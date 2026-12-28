import { View, Text, Pressable, StyleSheet } from "react-native";
import { Product } from "@/types/product";
import { LinearGradient } from 'expo-linear-gradient';


interface ProductCardProps{
    product: Product;
    onViewDetails: (product: Product) => void

}

export default function ProductCard({product, onViewDetails}: ProductCardProps){


    function handlePress(){
        onViewDetails(product)
    }

    return(
        <View style={styles.container}>
            <Text style={styles.name}>{product.name}</Text>
            <Text style={styles.shortDescription}>{product.shortDescription}</Text>
            <Text style={styles.price}>Rs. {product.price.toFixed(2)}</Text>

            <Pressable
                onPress={handlePress}
                style={({ pressed }) => ({
                    opacity: pressed ? 0.7 : 1
                })}
            >
                <LinearGradient
                    colors={['#FF3B1D', '#FF7500', '#FFC15E']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.gradient}
                >
                    <Text style={styles.buttonText}>
                        View Details
                    </Text>
                </LinearGradient>
            </Pressable>        
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        borderRadius: 20,
        backgroundColor: '#ffffff',
        paddingHorizontal: 15,
        paddingVertical: 10,
        minHeight: 200,
        justifyContent: 'space-between',
    },
    name: {
        fontWeight: 'bold',
        fontSize: 25,
        color:  "#000000"
    },
    shortDescription: {
        color: "#A9A9A9",
        fontSize: 18
    },
    price: {
        fontWeight: '600',
        fontSize: 18,
        color:  "#000000"
    },

    // button: {
    //     borderRadius: 20,
    //     paddingHorizontal: 6,
    //     paddingVertical: 2,
    //     alignItems: "center",
    //     justifyContent: "center",
    //     height: 35
    // },
    buttonText: {
        color:  "#ffffff",
        fontWeight: '600',
        fontSize: 15,
    },
    gradient: {
        paddingVertical: 14,
        paddingHorizontal: 28,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 20
    },

});

