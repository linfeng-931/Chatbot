import { StyleSheet, Text, View } from "react-native";
import Chat from "./component/chat";
import Header from "./component/Header";

export default function Page() {
  return (
    <View style={styles.container}>
      <View style={styles.main}>
        <Header/>
        <Chat/>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    width: '100%',
  },
  main: {
    flex: 1,
    justifyContent: "center",
    marginHorizontal: "auto",
    width: '100%',
  },
  title: {
    fontSize: 64,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 36,
    color: "#38434D",
  },
});
