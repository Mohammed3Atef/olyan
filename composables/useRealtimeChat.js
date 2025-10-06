import useApiHandler from "./baseUseFetch.js";

export const useRealtimeChat = () => {
    const { $pusher } = useNuxtApp();
    const { sendMessage: apiSendMessage } = useChatAPI();

    // Subscribe to a chat channel
    const subscribeToChat = (chatId, onNewMessage) => {
        const channelName = `chat-${chatId}`;
        console.log(`📡 Subscribing to channel: ${channelName}`);

        const channel = $pusher.subscribe(channelName);

        channel.bind("new-message", (data) => {
            console.log(`📨 New message received on ${channelName}:`, data);
            onNewMessage(data);
        });

        channel.bind("pusher:subscription_succeeded", () => {
            console.log(`✅ Successfully subscribed to ${channelName}`);
        });

        channel.bind("pusher:subscription_error", (error) => {
            console.error(`❌ Failed to subscribe to ${channelName}:`, error);
        });

        return channel;
    };

    // Unsubscribe from a chat channel
    const unsubscribeFromChat = (chatId) => {
        $pusher.unsubscribe(`chat-${chatId}`);
    };

    // Send a message via your API and trigger real-time update
    const sendMessage = async (
        receiverId,
        messageText,
        senderId,
        conversationId = null
    ) => {
        try {
            console.log("🚀 Sending message:", {
                receiverId,
                messageText,
                senderId,
                conversationId,
            });

            // Send message via your existing API with correct format
            // const messageData = {
            //     receiver_id: parseInt(receiverId), // Ensure it's a number
            //     message: messageText,
            // };

            const messageData = new FormData();
            messageData.append("receiver_id", parseInt(receiverId));
            messageData.append("message", messageText);

            console.log("📤 Sending to API:", messageData);
            const response = await apiSendMessage(messageData);
            console.log("✅ API response:", response);

            // Use conversationId if available, otherwise fall back to receiverId
            const chatId = conversationId || receiverId;

            // Also trigger real-time update via Pusher (internal API route)
            const pusherPayload = {
                chatId: chatId, // Use conversationId for proper channel matching
                message: {
                    text: messageText,
                    media: null, // No media for text messages
                    id: response.id || Date.now(),
                },
                senderId,
            };

            console.log("📡 Triggering Pusher broadcast:", pusherPayload);
            const pusherResponse = await $fetch("/api/chat/send-message", {
                method: "POST",
                body: pusherPayload,
            });
            console.log("✅ Pusher broadcast response:", pusherResponse);

            return response;
        } catch (error) {
            console.error("❌ Failed to send message:", error);
            throw error;
        }
    };

    // Send media message via API and trigger real-time update
    const sendMediaMessage = async (
        receiverId,
        file,
        senderId,
        conversationId = null
    ) => {
        try {
            console.log("🚀 Sending media message:", {
                receiverId,
                file: file.name,
                senderId,
                conversationId,
            });

            // Create FormData for file upload
            const formData = new FormData();
            formData.append("receiver_id", parseInt(receiverId));
            formData.append("message", `[${file.type.split("/")[0]}]`); // e.g., [image], [video], [audio]
            formData.append("attachment", file); // File object

            console.log("📤 Sending media to API with FormData");
            const response = await apiSendMessage(formData);
            console.log("✅ Media API response:", response);
            console.log("🔍 Response structure:", {
                hasAttachmentUrl: !!response.attachment_url,
                attachmentUrl: response.attachment_url,
                hasUrl: !!response.url,
                url: response.url,
                hasPath: !!response.path,
                path: response.path,
                allKeys: Object.keys(response),
            });

            // Extract the attachment URL from the response
            // Check if response has nested data structure
            const responseData = response.data || response;
            const attachmentUrl =
                responseData.attachment_url ||
                responseData.url ||
                responseData.path ||
                response.attachment_url ||
                response.url ||
                response.path;
            console.log("🔗 Extracted attachment URL:", attachmentUrl);
            console.log("🔗 Response data:", responseData);

            // Use conversationId if available, otherwise fall back to receiverId
            const chatId = conversationId || receiverId;

            // Also trigger real-time update via Pusher (internal API route)
            const pusherPayload = {
                chatId: chatId,
                message: {
                    // text: `[${file.type.split("/")[0]}]`, // e.g., [image], [video], [audio]
                    media: {
                        type: file.type.split("/")[0], // image, video, audio
                        url: attachmentUrl, // Use the extracted attachment URL
                    },
                    id: response.id || Date.now(),
                },
                senderId,
            };

            console.log(
                "📡 Triggering Pusher broadcast for media:",
                pusherPayload
            );
            const pusherResponse = await $fetch("/api/chat/send-message", {
                method: "POST",
                body: pusherPayload,
            });
            console.log("✅ Pusher broadcast response:", pusherResponse);

            return response;
        } catch (error) {
            console.error("❌ Failed to send media message:", error);
            throw error;
        }
    };

    return {
        subscribeToChat,
        unsubscribeFromChat,
        sendMessage,
        sendMediaMessage,
    };
};
