import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { products } from '@/data/products';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import QuantitySelector from '@/components/QuantitySelector';

export default function ProductDetailsScreen() {

    const [quantity, setQuantity] = useState(1)

    const router = useRouter();

    const { id } = useLocalSearchParams<{ id: string }>();

    const productId = Number(id);

    const product = Number.isFinite(productId)
        ? products.find((item) => item.id === productId)
        : undefined;

    function handleIncreaseQuantity(){
        setQuantity(currentQuantity => currentQuantity + 1)
    }

    function handleDecreaseQuantity(){
        setQuantity(currentQuantity => Math.max(1, currentQuantity - 1))
    }

    if (!product) {
        return (
            <View style={styles.container}>
                <Text style={styles.heading}>
                    Product not found
                </Text>

                <Text style={styles.description}>
                    No product exists with ID: {id}
                </Text>

                <Pressable onPress={() => router.back()}>
                    <Text style={styles.backButton}>Go Back</Text>
                </Pressable>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.screen}>

            <ScrollView contentContainerStyle={styles.content}>

                <Pressable onPress={() => router.back()}>
                    <Text style={styles.backButton}>← Back</Text>
                </Pressable>

                <Text style={styles.heading}>
                    Product Details
                </Text>

                <View style={styles.productContainer}>
                    <Text style={styles.name}>
                        {product.name}
                    </Text>

                    <Text style={styles.description}>
                        {product.description}
                    </Text>

                    <Text style={styles.price}>
                        Rs. {product.price.toFixed(2)}
                    </Text>
                </View>
                <QuantitySelector quantity={quantity} onIncrease={handleIncreaseQuantity} onDecrease={handleDecreaseQuantity}/>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#FFFFFF',
    },

    heading: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#000000',
        marginVertical: 20,
    },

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

    backButton: {
        fontSize: 16,
        color: '#FF7500',
        fontWeight: 'bold',
    },
    screen: {
        flex: 1,
        backgroundColor: '#FFFFFF'
    },
    content: {
        padding: 20,
        paddingBottom: 32
    },
});