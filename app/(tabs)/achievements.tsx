import React from 'react';
import { StyleSheet, Text, View } from 'react-native';


function AchievementsScreen() {
    return (
        <View style={styles.container}>
            <Text>Logros</Text>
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


export default AchievementsScreen;