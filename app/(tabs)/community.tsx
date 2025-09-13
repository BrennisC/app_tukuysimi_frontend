import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

function CommunityScreen() {
    return (
        <View style={styles.container}>
            <Text>Comunidad</Text>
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


export default CommunityScreen;