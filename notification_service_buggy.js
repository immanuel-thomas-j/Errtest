/**
 * Notification Dispatch Service
 * Line 9 contains an unhandled null-pointer bug when 'session' is undefined or missing.
 */
function dispatchNotification(session) {
  console.log("Dispatching notification to device...");

  // ⚠️ BUG HERE: Direct property access on session.device without null guard check!
  if (!session) {
    throw new Error('Invalid payload: session is required');
  }
  const deviceId = session.device;
  const soundPreference = session.preferences || 'default';

  return {
    status: 'dispatched',
    deviceId: deviceId,
    sound: soundPreference,
    dispatchedAt: new Date().toISOString()
  };
}

module.exports = { dispatchNotification };
