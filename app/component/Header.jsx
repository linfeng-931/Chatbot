import { View, Text } from "react-native"

export default function Header() {
    return (
        <View style={{
            width: '100%',
            height: 110,
            top: -60,
            justifyContent: 'flex-end',
            paddingBottom: 20,
            boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
            backgroundColor: "#fff",
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.1,
            shadowRadius: 2,
            elevation: 2,
            position:'absolute',
            zIndex:1,
        }}
        >
            <Text style={{ fontSize: 16, fontWeight: 600, alignSelf: 'center' }}>小助理</Text>
        </View>
    )
}