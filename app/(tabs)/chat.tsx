import React, { useState } from 'react';
import { View, Text, Pressable, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { useChatClient } from '@/providers/ChatProvider';

let ChannelList: any, Channel: any, MessageList: any, MessageInput: any;

if (Platform.OS !== 'web') {
  const stream = require('stream-chat-expo');
  ChannelList = stream.ChannelList;
  Channel = stream.Channel;
  MessageList = stream.MessageList;
  MessageInput = stream.MessageInput;
}

const filters = { members: { $in: ['alex'] }, type: 'messaging' as const };
const sort = { last_message_at: -1 as const };

export default function ChatScreen() {
  const [channel, setChannel] = useState<any>(null);
  const { isReady } = useChatClient();

  // Web fallback
  if (Platform.OS === 'web' || !isReady) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.container}>
          <Text style={[Typography.h1, { paddingHorizontal: 20, paddingTop: 16 }]}>Chat</Text>
          <Text style={styles.placeholder}>
            Chat is available on the mobile app. Open this in Expo Go to use chat.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (channel) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <Channel channel={channel}>
          <View style={styles.header}>
            <Pressable onPress={() => setChannel(null)}>
              <Text style={styles.backText}>Back</Text>
            </Pressable>
            <Text style={styles.headerTitle}>
              {channel.data?.name || 'Chat'}
            </Text>
            <View style={{ width: 40 }} />
          </View>
          <MessageList />
          <MessageInput />
        </Channel>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <Text style={[Typography.h1, { paddingHorizontal: 20, paddingTop: 16 }]}>Chat</Text>
        <ChannelList
          filters={filters}
          sort={sort}
          onSelect={(selectedChannel: any) => setChannel(selectedChannel)}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  placeholder: {
    marginTop: 8,
    fontSize: 14,
    color: Colors.secondaryText,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  backText: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.primaryText,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primaryText,
  },
});
