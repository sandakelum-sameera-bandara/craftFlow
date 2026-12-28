import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import type { Product } from "@/types/product"
import { SafeAreaView } from 'react-native-safe-area-context'
import {
    View,
    Text,
    StyleSheet,
    FlatList,
} from "react-native";
import { useRouter } from 'expo-router'

const ItemSeparator = () => <View style={styles.separator} />;


export default function HomeScreen() {

    const router = useRouter()

    function handleViewDetails(product: Product) {

        router.push({
            pathname: '/product/[id]',
            params: {
                id: product.id.toString()
            }
        });

}
    return (
        <SafeAreaView 
            edges={['top', 'left', 'right']}
            style={styles.container}
        >
            <View style={styles.headerContainer}>
                <Text style={styles.header}>CraftFlow</Text>
                <Text style={styles.headerMessage}>Welcome to CraftFlow.</Text>
            </View>
            <View style={styles.horizontalLine} />
            <View style={styles.catalogueContainer}>
                <Text style={styles.catalogueHeading}>Our Product</Text>
                <FlatList
                    style={{ flex: 1 }}
                    contentContainerStyle={{ paddingBottom: 24 }}
                    data={products}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({item}) => (
                        <ProductCard
                            product={item}
                            onViewDetails={handleViewDetails}
                        />
                    )}
                    ItemSeparatorComponent={ItemSeparator}
                />

            </View>

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#CBD5E1",
        flex: 1
    },
    headerContainer: {
        backgroundColor: "#CBD5E1",
        height: 150,
        padding: 20,
        justifyContent: "space-evenly"
    },
    header: {
        color: "#000000",
        fontSize: 30,
        fontWeight: "bold"
    },
    headerMessage: {
        color: "#A9A9A9",
        fontSize: 20,
    },
    catalogueHeading: {
        marginBottom: 10,
        fontWeight: 'bold',
        fontSize: 25,
        color:  "#000000"
    },
    catalogueContainer: {
        flex: 1,
        padding: 20
    },
    separator: {
        height: 15,
    },
    horizontalLine: {
        height: 1, // Or use StyleSheet.hairlineWidth
        backgroundColor: '#A9A9A9',
        marginVertical: 10,
        marginHorizontal: 20
    },



});