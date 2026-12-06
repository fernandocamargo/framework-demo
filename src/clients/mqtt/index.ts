import mqtt from "mqtt";

export default ({ environment: { MQTT_URL } }) => mqtt.connect(MQTT_URL);
