import { View, Text, StyleSheet, Pressable, ScrollView, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { products } from '@/data/products';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import QuantitySelector from '@/components/QuantitySelector';
import ProductInfo from '@/components/ProductInfo';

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
    const validProduct = product;
    const subtotal = product.price * quantity

    function handleAddToCart() {
        Alert.alert(
            'Cart Preview',
            `${quantity} x ${validProduct.name}\nSubtotal: Rs. ${subtotal.toFixed(2)}`,
            [
                { text: 'OK' }
            ]
        );
    }
    return (
        <SafeAreaView style={styles.screen}>

            <ScrollView contentContainerStyle={styles.content}>

                <Pressable 
                    onPress={() => router.back()}
                    accessibilityRole="button"
                    accessibilityLabel="Back"
                    accessibilityHint="Returns to the previous screen."
                >
                    <Text style={styles.backButton}> ⇽ Back</Text>
                </Pressable>

                <Text style={styles.heading}>
                    Product Details
                </Text>

                <ProductInfo name={product.name} description={product.description} price={product.price}/>


                <Text style={styles.sectionHeading}>Select quantity</Text>
                <QuantitySelector quantity={quantity} onIncrease={handleIncreaseQuantity} onDecrease={handleDecreaseQuantity}/>

                <View style={styles.orderSummaryContainer}>
                    <Text style={{ fontWeight: 'bold', fontSize: 20 }}>Order summary</Text>

                    <View style={styles.orderSummaryNormal}>
                        <Text style={styles.orderSummaryNormalText}>Unit price</Text>
                        <Text style={styles.orderSummaryNormalText}>Rs. {product.price.toFixed(2)}</Text>
                    </View>
                    <View style={styles.orderSummaryNormal}>
                        <Text style={styles.orderSummaryNormalText}>Quantity</Text>
                        <Text style={styles.orderSummaryNormalText}>{quantity}</Text>
                    </View>
                    <View style={styles.horizontalLine} />
                    
                    <View style={styles.orderSummaryNormal}>
                        <Text style={styles.subtotal}>Subtotal</Text>
                        <Text style={styles.subtotal}>Rs. { subtotal.toFixed(2) }</Text>
                    </View>

                </View>

                <Pressable
                    style={styles.addToCartButton}
                    onPress={handleAddToCart}
                    accessibilityRole="button"
                    accessibilityLabel="Preview selected product in cart"
                    accessibilityHint="Displays the selected product, quantity and subtotal"
                >
                    <Text style={styles.addToCartButtonText}>Preview Cart</Text>
                </Pressable>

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
    backButton: {
        fontSize: 16,
        color: '#990033',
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
    subtotal: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    horizontalLine: {
        height: 1,
        backgroundColor: '#A9A9A9',
        marginVertical: 10,
        marginHorizontal: 5,
    },
    orderSummaryNormalText: {
        fontSize: 18
    },
    orderSummaryNormal: { 
        flexDirection: 'row', 
        justifyContent: 'space-between' 
    },
    orderSummaryContainer: {
        borderWidth: 1,
        borderRadius: 12,
        borderColor: '#CBD5E1',
        padding: 16,
        backgroundColor: '#F1F5F9',
        gap: 10
    },
    description: {
        fontSize: 16,
        color: '#475569',
        marginBottom: 15,
    },
    sectionHeading: {
        fontWeight: 'bold',
        marginTop: 20,
        fontSize: 20,
    },
    addToCartButton: {
        backgroundColor: '#990033',
        padding: 16,
        borderRadius: 12,
        marginTop: 2,
        alignItems: 'center',
        justifyContent: 'center',
    },
    addToCartButtonText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#ffffff',
    }


});