import { StyleSheet, Text, View } from "react-native";

function GamesScreen() {
    return (
        <View style={styles.container}>
            <Text>Juegos</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
});


export default GamesScreen;