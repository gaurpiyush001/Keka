import assert from "node:assert/strict";
import { test } from "node:test";
import pino from "pino";
import { createApp } from "../src/app.js";
import { NotificationChannel } from "../src/channels/notification-channel.js";
import { InMemoryNotificationRepository } from "../src/repositories/in-memory-notification.repository.js";
import { ChannelRegistry } from "../src/services/channel-registry.js";
import { NotificationService } from "../src/services/notification.service.js";

class TestChannel extends NotificationChannel {
  constructor({ shouldFail = false } = {}) {
    super("test");
    this.shouldFail = shouldFail;
  }

  async send() {
    if (this.shouldFail) {
      throw new Error("provider unavailable");
    }

    return { providerMessageId: "provider-123" };
  }
}

function createService(channel) {
  const repository = new InMemoryNotificationRepository();
  const logger = { info() {}, error() {} };
  const service = new NotificationService({
    repository,
    channelRegistry: new ChannelRegistry([channel]),
    logger,
  });

  return { service, repository };
}

const notificationInput = {
  channel: "test",
  recipient: "person@example.com",
  subject: "Hello",
  message: "Interview reminder",
};

test("sends a notification and persists its SENT status", async () => {
  const { service, repository } = createService(new TestChannel());

  const sent = await service.send(notificationInput);
  const saved = await repository.findById(sent.id);

  assert.equal(sent.status, "SENT");
  assert.equal(sent.providerMessageId, "provider-123");
  assert.deepEqual(saved, sent);
});

test("persists FAILED status when a channel provider throws", async () => {
  const { service, repository } = createService(
    new TestChannel({ shouldFail: true }),
  );

  const failed = await service.send(notificationInput);
  const saved = await repository.findById(failed.id);

  assert.equal(failed.status, "FAILED");
  assert.equal(failed.providerMessageId, null);
  assert.deepEqual(saved, failed);
});

test("POST /notifications validates input and sends via a configured channel", async () => {
  const app = createApp({ logger: pino({ level: "silent" }) });
  const server = app.listen(0, "127.0.0.1");

  try {
    await new Promise((resolve, reject) => {
      server.once("listening", resolve);
      server.once("error", reject);
    });

    const address = server.address();
    const baseUrl = `http://127.0.0.1:${address.port}/notifications`;
    const response = await fetch(baseUrl, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        connection: "close",
      },
      body: JSON.stringify({
        channel: "email",
        recipient: "person@example.com",
        subject: "Hello",
        message: "Interview reminder",
      }),
    });
    const notification = await response.json();

    assert.equal(response.status, 201);
    assert.equal(notification.channel, "email");
    assert.equal(notification.status, "SENT");

    const invalidResponse = await fetch(baseUrl, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        connection: "close",
      },
      body: JSON.stringify({ channel: "email", message: "Missing recipient" }),
    });

    assert.equal(invalidResponse.status, 400);
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
});
