import mqtt from "mqtt";

const AIO_USERNAME = import.meta.env.VITE_AIO_USERNAME;
const AIO_KEY = import.meta.env.VITE_AIO_KEY;
const AIO_URL = import.meta.env.VITE_AIO_URL;

let mqttClient = null;

// Map of topic → onMessage handler
const topicHandlers = new Map();

export const getMqttClient = () => {
    if (mqttClient && mqttClient.connected) return mqttClient;

    if (!mqttClient) {
        mqttClient = mqtt.connect(AIO_URL, {
            username: AIO_USERNAME,
            password: AIO_KEY,
            reconnectPeriod: 3000,
        });

        mqttClient.on("connect", () => {
            console.log("✅ Connected to Adafruit MQTT broker");

            // Re-subscribe all topics on reconnect
            for (const topic of topicHandlers.keys()) {
                mqttClient.subscribe(topic, (err) => {
                    if (err) console.error(`❌ Failed to re-subscribe to ${topic}:`, err);
                    else console.log(`🔁 Re-subscribed to ${topic}`);
                });
            }
        });

        mqttClient.on("reconnect", () => console.log("♻️ Reconnecting to Adafruit MQTT..."));
        mqttClient.on("close", () => console.warn("⚠️ MQTT connection closed"));
        mqttClient.on("error", (err) => console.error("❌ MQTT error:", err));

        // Register one global message handler
        mqttClient.on("message", (topic, message) => {
            const handler = topicHandlers.get(topic);
            if (handler) handler(message.toString());
        });
    }

    return mqttClient;
};

export const connectToAioFeed = (feedName, onMessage) => {
    const client = getMqttClient();
    const topic = feedName.includes("/")
        ? feedName
        : `${AIO_USERNAME}/feeds/${feedName}`;

    // Only subscribe if not already subscribed
    const alreadySubscribed = topicHandlers.has(topic);
    topicHandlers.set(topic, onMessage);

    if (!alreadySubscribed) {
        if (client.connected) {
            client.subscribe(topic, (err) => {
                if (err) console.error(`❌ Failed to subscribe to ${topic}:`, err);
                else console.log(`📡 Subscribed to ${topic}`);
            });
        } else {
            client.once("connect", () => {
                client.subscribe(topic, (err) => {
                    if (err) console.error(`❌ Failed to subscribe to ${topic}:`, err);
                    else console.log(`📡 Subscribed to ${topic}`);
                });
            });
        }
    }

    return client;
};

export const publishToAioFeed = (feedName, value) => {
    const client = getMqttClient();
    const topic = feedName.includes("/")
        ? feedName
        : `${AIO_USERNAME}/feeds/${feedName}`;

    if (!client.connected) {
        console.warn(`⚠️ MQTT not yet connected — will publish ${value} to ${topic} after reconnect`);
        client.once("connect", () => client.publish(topic, String(value)));
        return;
    }

    client.publish(topic, String(value), {}, (err) => {
        if (err) console.error(`❌ Failed to publish to ${topic}:`, err);
        else console.log(`📤 Published ${value} → ${topic}`);
    });
};
