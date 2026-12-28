import { View, Pressable, Text, StyleSheet } from 'react-native'


interface QuantitySelectorProps {
    quantity: number;
    onIncrease: () => void;
    onDecrease: () => void;
}

export default function QuantitySelector({quantity, onIncrease, onDecrease}: QuantitySelectorProps){
    return (
        <View style={styles.container}>

            <Pressable
                accessibilityRole="button"
                accessibilityLabel="Increase quantity"
                onPress={onIncrease}
                style={styles.quantityButton}
            >
                <Text style={styles.buttonText}>+</Text>
            </Pressable>

            <View>
                <Text style={styles.quantity}>{quantity}</Text>
            </View>


            <Pressable
                accessibilityRole="button"
                accessibilityLabel="Increase quantity"
                onPress={onDecrease}
                style={styles.quantityButton}
            >
                <Text style={styles.buttonText}>-</Text>
            </Pressable>
        </View>

    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        margin: 20,
        gap: 20
    },
    quantity: {
        fontSize: 50,
        color: '#FF7500',
        fontWeight: 'bold'
    },
    quantityButton: {
        backgroundColor: '#FF7500',
        borderRadius: 15,
        paddingHorizontal: 6,
        paddingVertical: 2,
        alignItems: "center",
        justifyContent: "center",
        width: 55,
        height: 55,
        margin: 10
    },
    buttonText: {
        fontSize: 30,
        color: '#FFFFFF',
        fontWeight: 'bold'
    }

})