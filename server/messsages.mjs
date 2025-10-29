export function addMessage(messages, message) {
  messages.push(message);
}

export function getMessageById(messages, id) {
  return messages.find((message) => message.id === id);
}

export function updateSentStatus(messages, id, status) {
  const message = getMessageById(messages, id);
  if (message) {
    message.isSent = status;
  }
}

export function updateReceivedStatus(messages, id, status) {
  const message = getMessageById(messages, id);
  if (message) {
    message.isReceived = status;
  }
}

export function updateReadStatus(messages, id, status) {
  const message = getMessageById(messages, id);
  if (message) {
    message.isRead = status;
  }
}

export function updateAllMessagesStatus(messages, statusType, status) {
  messages.forEach((message) => {
    if (statusType === "sent") {
      message.isSent = status;
    } else if (statusType === "received") {
      message.isReceived = status;
    } else if (statusType === "read") {
      message.isRead = status;
    }
  });
}
