import { Text, View, TextInput, ScrollView, Pressable, KeyboardAvoidingView, Platform, ActivityIndicator } from "react-native";
import { useState, useRef } from "react";
import groq from "../../services/groqChatService";
import { SendHorizontal } from "lucide-react-native";
import { DotIndicator } from 'react-native-indicators';

export default function Chat() {
    const scrollViewRef = useRef(null);
    const [input, setInput] = useState('');
    const [rows, setRows] = useState([]);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState(null);

    const SYSTEM_PROMPT = {
        role: 'system',
        content: '你是一位友善的助理，請用繁體中文（台灣用語）簡潔、有條理的回答。',
    };

    const handleSend = async () => {
        const trimmed = input.trim();
        if (!trimmed || sending) return;

        setError(null);
        setInput('');

        const userRow = { role: 'user', content: trimmed };
        const nextRows = [...rows, userRow];
        setRows(nextRows);
        setSending(true);

        const apiMessages = [SYSTEM_PROMPT, ...nextRows];

        try {
            const reply = await groq(apiMessages);
            setRows((r) => [...r, { role: 'assistant', content: reply }]);
        } catch (e) {
            const message = e instanceof Error ? e.message : '發生錯誤';
            setError(message);
        } finally {
            setSending(false);
        }
    };

    return (
        <>
            <KeyboardAvoidingView
                style={{ flex: 1, width: '100%'}}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
            >
                <ScrollView
                    ref={scrollViewRef}
                    style={{ flex: 1, width: '100%' }}
                    contentContainerStyle={{ paddingTop: 50, paddingBottom: 20, padding:24 }}
                    onContentSizeChange={() => {
                        scrollViewRef.current?.scrollToEnd({ animated: true });
                    }}
                    onLayout={() => {
                        scrollViewRef.current?.scrollToEnd({ animated: true });
                    }}
                >
                    {rows.map((msg, index) => {
                        const isUser = msg.role === 'user';
                        const bubbleColor = isUser ? '#FFA000' : '#f5f5f5ff';

                        return (
                            <View
                                key={index}
                                style={{
                                    marginVertical: 8,
                                    alignSelf: isUser ? "flex-end" : "flex-start",
                                    position: 'relative'
                                }}
                            >
                                {/* 對話主氣泡 */}
                                <View style={{
                                    backgroundColor: bubbleColor,
                                    padding: 12,
                                    borderRadius: 12,
                                    borderTopRightRadius: isUser ? 4 : 12,
                                    borderTopLeftRadius: isUser ? 12 : 4,
                                    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                                    shadowColor: '#000',
                                    shadowOffset: { width: 0, height: 1 },
                                    shadowOpacity: 0.1,
                                    shadowRadius: 2,
                                    elevation: 2,
                                }}>
                                    <Text style={{ color: isUser ? '#fff' : '#525252ff', fontSize: 16, lineHeight: 22 }}>
                                        {msg.content}
                                    </Text>
                                </View>

                                {/* 說話小箭頭 */}
                                <View
                                    style={{
                                        position: 'absolute',
                                        top: 0,
                                        width: 0,
                                        height: 0,
                                        backgroundColor: 'transparent',
                                        borderStyle: 'solid',
                                        borderTopWidth: 0,
                                        borderBottomWidth: 10, // 箭頭高度

                                        ...(isUser ? {
                                            right: -6,
                                            borderLeftWidth: 8,
                                            borderRightWidth: 0,
                                            borderBottomColor: 'transparent',
                                            borderLeftColor: bubbleColor,
                                        } : {
                                            left: -6,
                                            borderLeftWidth: 0,
                                            borderRightWidth: 8,
                                            borderBottomColor: 'transparent',
                                            borderRightColor: bubbleColor,
                                        }),
                                    }}
                                />
                            </View>
                        );
                    })}
                    {sending && (
                        <View key="sending-container" style={{ flexDirection: 'row', marginVertical: 12, gap: 8 }}>
                            <DotIndicator key="sending-dots" size={5} color="#999" count={3} />
                        </View>
                    )}
                    {error && <Text style={{ color: 'red' }}>{error}</Text>}
                </ScrollView>

                <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10, paddingHorizontal:24}}>
                    <TextInput
                        value={input}
                        onChangeText={setInput}
                        placeholder="請輸入訊息..."
                        style={{ borderWidth: 1, borderColor: '#e1e1e1ff', padding: 14, borderRadius: 100, width: '90%' }}
                    />
                    <Pressable
                        style={({ pressed }) => ({
                            opacity: pressed ? 0.5 : 1,
                        })}
                        onPress={() => handleSend()}
                        disabled={sending || !input.trim()}
                    >
                        <View style={{ backgroundColor: (sending || !input.trim()) ? '#ffe8bfff' : '#FFA000', borderRadius: 100, height: 40, width: 40, alignItems: 'center', justifyContent: 'center' }}>
                            {sending ? (
                                <ActivityIndicator size="small" color="#fff" />
                            ) : (
                                <SendHorizontal color='#fff' size={20} />
                            )}
                        </View>
                    </Pressable>

                </View>
            </KeyboardAvoidingView>
        </>
    )
}