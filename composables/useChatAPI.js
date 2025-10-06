import useApiHandler from "./baseUseFetch.js";

export const useChatAPI = () => {
    // Get all conversations
    const getConversations = async () => {
        try {
            const response = await useApiHandler("chat/conversations", "GET");
            if (response.success) {
                return response.data.data; // Extract the data array from response
            } else {
                console.error(
                    "Failed to fetch conversations:",
                    response.message
                );
                throw new Error(response.message);
            }
        } catch (error) {
            console.error("Failed to fetch conversations:", error);
            throw error;
        }
    };

    // Get messages for a specific conversation
    const getMessages = async (conversationId) => {
        console.log("Getting messages for conversation:", conversationId);

        try {
            const response = await useApiHandler(
                `chat/messages/${conversationId}`,
                "GET"
            );
            if (response.success) {
                return response.data.data; // Extract the data array from response
            } else {
                console.error("Failed to fetch messages:", response.message);
                throw new Error(response.message);
            }
        } catch (error) {
            console.error("Failed to fetch messages:", error);
            throw error;
        }
    };

    // Get messages by user
    const getMessagesByUser = async (userId) => {
        try {
            const response = await useApiHandler(
                `chat/messages-by-user/${userId}`,
                "GET"
            );
            if (response.success) {
                return response.data.data; // Extract the data array from response
            } else {
                console.error(
                    "Failed to fetch messages by user:",
                    response.message
                );
                throw new Error(response.message);
            }
        } catch (error) {
            console.error("Failed to fetch messages by user:", error);
            throw error;
        }
    };

    // Send a message (supports both text and file attachments)
    const sendMessage = async (messageData) => {
        try {
            // Determine if this is a file upload or regular message
            const isFileUpload =
                messageData instanceof FormData || messageData.attachment;

            const response = await useApiHandler(
                "chat/send",
                "POST",
                messageData,
                isFileUpload ? { payloadType: "formdata" } : {}
            );
            if (response.success) {
                return response.data; // Return the full response data
            } else {
                console.error("Failed to send message:", response.message);
                throw new Error(response.message);
            }
        } catch (error) {
            console.error("Failed to send message:", error);
            throw error;
        }
    };

    return {
        getConversations,
        getMessages,
        getMessagesByUser,
        sendMessage,
    };
};
