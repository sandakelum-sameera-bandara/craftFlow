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
                onPress={onIncrease}
                style={styles.quantityButton}
                accessibilityRole="button"
                accessibilityLabel="Increase quantity"
                accessibilityHint="Increase the selected product quantity by one"
            >
                <Text style={styles.buttonText}>+</Text>
            </Pressable>

            <View>
                <Text style={styles.quantity}>{quantity}</Text>
            </View>


            <Pressable
                onPress={onDecrease}
                style={styles.quantityButton}
                accessibilityRole="button"
                accessibilityLabel="Decrease quantity"
                accessibilityHint="Decrease the selected product quantity by one"
                accessibilityState={{ disabled: quantity <= 1 }}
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
        margin: 10,
        gap: 10
    },
    quantity: {
        fontSize: 40,
        color: '#990033',
        fontWeight: 'bold'
    },
    quantityButton: {
        backgroundColor: '#990033',
        borderRadius: 15,
        paddingHorizontal: 6,
        paddingVertical: 2,
        alignItems: "center",
        justifyContent: "center",
        width: 40,
        height: 40,
        margin: 10
    },
    buttonText: {
        fontSize: 30,
        color: '#FFFFFF',
        fontWeight: 'bold'
    }

})