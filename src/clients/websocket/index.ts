export default ({ environment: { ECHO_URL } }) => new WebSocket(ECHO_URL);
