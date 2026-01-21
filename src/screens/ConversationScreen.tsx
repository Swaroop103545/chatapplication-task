// src/screens/ConversationScreen.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform, StatusBar } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { Colors, Spacing, FontSizes, Shadows } from '../theme';
import { useNavigation } from '@react-navigation/native';

type Message = {
    id: string;
    senderId: string;
    text: string;
    timestamp: number;
};

const ConversationScreen = () => {
    const navigation = useNavigation();
    const user = useSelector((state: RootState) => state.user.user);
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');

    const sendMessage = () => {
        if (!input.trim()) return;
        const newMsg: Message = {
            id: Date.now().toString(),
            senderId: user?.id ?? 'guest',
            text: input,
            timestamp: Date.now(),
        };
        setMessages(prev => [...prev, newMsg]);
        setInput('');
    };

    const renderItem = ({ item }: { item: Message }) => {
        const isMe = item.senderId === user?.id;
        return (
            <View style={[styles.messageRow, isMe ? styles.myMessageRow : styles.otherMessageRow]}>
                {!isMe && <View style={styles.avatarPlaceholder}><Text style={styles.avatarText}>?</Text></View>}
                <View style={[styles.messageBubble, isMe ? styles.myMessage : styles.otherMessage]}>
                    <Text style={[styles.messageText, isMe ? styles.myMessageText : styles.otherMessageText]}>
                        {item.text}
                    </Text>
                    <Text style={[styles.timeText, isMe ? styles.myTimeText : styles.otherTimeText]}>
                        12:30 PM
                    </Text>
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.surface} />
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backButtonText}>←</Text>
                </TouchableOpacity>
                <View style={styles.headerInfo}>
                    <Text style={styles.headerTitle}>Conversation</Text>
                    <Text style={styles.headerStatus}>Active now</Text>
                </View>
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={styles.keyboardAvoiding}
            >
                <FlatList
                    data={messages}
                    keyExtractor={item => item.id}
                    renderItem={renderItem}
                    contentContainerStyle={styles.messageList}
                    showsVerticalScrollIndicator={false}
                />
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder="Type a message..."
                        placeholderTextColor={Colors.textLight}
                        value={input}
                        onChangeText={setInput}
                        multiline
                    />
                    <TouchableOpacity style={styles.sendButton} onPress={sendMessage} disabled={!input.trim()}>
                        <Text style={styles.sendButtonText}>Send</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.md,
        backgroundColor: Colors.surface,
        ...Shadows.small,
        zIndex: 10,
    },
    backButton: {
        padding: Spacing.sm,
        marginRight: Spacing.sm,
    },
    backButtonText: {
        fontSize: FontSizes.xlarge,
        color: Colors.textPrimary,
    },
    headerInfo: {
        flex: 1,
    },
    headerTitle: {
        fontSize: FontSizes.medium,
        fontWeight: 'bold',
        color: Colors.textPrimary,
    },
    headerStatus: {
        fontSize: FontSizes.small,
        color: Colors.online,
    },
    keyboardAvoiding: {
        flex: 1,
    },
    messageList: {
        padding: Spacing.md,
        paddingBottom: Spacing.xl,
    },
    messageRow: {
        flexDirection: 'row',
        marginBottom: Spacing.md,
        alignItems: 'flex-end',
    },
    myMessageRow: {
        justifyContent: 'flex-end',
    },
    otherMessageRow: {
        justifyContent: 'flex-start',
    },
    avatarPlaceholder: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: Colors.border,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.sm,
    },
    avatarText: {
        fontSize: FontSizes.small,
        color: Colors.textSecondary,
    },
    messageBubble: {
        maxWidth: '75%',
        padding: Spacing.md,
        borderRadius: 20,
        ...Shadows.small,
    },
    myMessage: {
        backgroundColor: Colors.primary,
        borderBottomRightRadius: 4,
    },
    otherMessage: {
        backgroundColor: Colors.surface,
        borderBottomLeftRadius: 4,
    },
    messageText: {
        fontSize: FontSizes.medium,
        lineHeight: 20,
    },
    myMessageText: {
        color: Colors.surface,
    },
    otherMessageText: {
        color: Colors.textPrimary,
    },
    timeText: {
        fontSize: FontSizes.tiny,
        marginTop: 4,
        alignSelf: 'flex-end',
    },
    myTimeText: {
        color: 'rgba(255, 255, 255, 0.7)',
    },
    otherTimeText: {
        color: Colors.textLight,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
        backgroundColor: Colors.surface,
        borderTopWidth: 1,
        borderTopColor: Colors.border,
    },
    input: {
        flex: 1,
        backgroundColor: Colors.background,
        borderRadius: 24,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        maxHeight: 100,
        fontSize: FontSizes.medium,
        color: Colors.textPrimary,
        marginRight: Spacing.md,
    },
    sendButton: {
        backgroundColor: Colors.primary,
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.sm,
        borderRadius: 20,
    },
    sendButtonText: {
        color: Colors.surface,
        fontWeight: '600',
        fontSize: FontSizes.medium,
    },
});

export default ConversationScreen;
