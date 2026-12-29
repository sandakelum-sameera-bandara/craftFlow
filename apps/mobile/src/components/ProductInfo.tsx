import { View, Text, StyleSheet } from "react-native";

interface ProductInfoProps{
    name: string;
    description: string;
    price: number;
}


export default function ProductInfo({ name, description, price }: ProductInfoProps){
    return(
        <View style={styles.productContainer}>
            <Text style={styles.name}>{name}</Text>

            <Text style={styles.description}>
                {description}
            </Text>

            <Text style={styles.price}>
                Rs. {price.toFixed(2)}
            </Text>
        </View>

    )
}

const styles = StyleSheet.create({
    productContainer: {
        backgroundColor: '#F1F5F9',
        padding: 20,
        borderRadius: 12,
    },

    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000000',
        marginBottom: 12,
    },

    description: {
        fontSize: 16,
        color: '#475569',
        marginBottom: 15,
    },

    price: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#036C5F',
    },

})