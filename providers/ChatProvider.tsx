import React, { useEffect, useState, createContext, useContext } from 'react';
import { ActivityIndicator, Platform, View, StyleSheet } from 'react-native';

const API_KEY = 'wx4xt762z7be';

const USER = {
  id: 'alex',
  name: 'Alex',
  image: 'https://ui-avatars.com/api/?name=Alex&background=000&color=fff',
};

const USER_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiYWxleCJ9.V-EyhA70wvhTwFZSbwKMPySqT9oPGpSRwwRDnDnW0OY';

interface ChatContextType {
  client: any;
  isReady: boolean;
}

const ChatContext = createContext<ChatContextType>({ client: null, isReady: false });

export function useChatClient() {
  return useContext(ChatContext);
}

export default function ChatProvider({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState(false);
  const [client, setClient] = useState<any>(null);
  const [ChatComponents, setChatComponents] = useState<any>(null);

  useEffect(() => {
    // Stream Chat SDK doesn't support web — skip on web
    if (Platform.OS === 'web') {
      setError(true);
      return;
    }

    const connect = async () => {
      try {
        const { StreamChat } = require('stream-chat');
        const streamClient = StreamChat.getInstance(API_KEY);
        await streamClient.connectUser(USER, USER_TOKEN);

        const components = require('stream-chat-expo');
        setChatComponents(components);
        setClient(streamClient);
        setIsReady(true);
      } catch (err) {
        console.error('Stream Chat connection failed:', err);
        setError(true);
      }
    };

    connect();

    return () => {
      if (client) {
        client.disconnectUser();
      }
    };
  }, []);

  if (error) {
    return <>{children}</>;
  }

  if (!isReady || !client || !ChatComponents) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#000000" />
      </View>
    );
  }

  const { Chat, OverlayProvider } = ChatComponents;

  return (
    <ChatContext.Provider value={{ client, isReady }}>
      <OverlayProvider>
        <Chat client={client}>
          {children}
        </Chat>
      </OverlayProvider>
    </ChatContext.Provider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
});
