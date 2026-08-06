/**
 * Auth Service Microservice
 * Bug: Direct property access on user.credentials without null guard
 */
function verifyCredentials(user) {
  console.log("Verifying user credentials...");
  if (!user) {
    throw new Error('Invalid payload: user is required');
  }
  const passwordHash = user.credentials.passwordHash;
  return { status: 'verified', hash: passwordHash };
}

module.exports = { verifyCredentials };