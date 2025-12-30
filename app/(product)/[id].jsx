import { useCart } from '@/contexts/cartContext'
import { ProductContext } from '@/contexts/productContext'
import { LinearGradient } from 'expo-linear-gradient'
import { useLocalSearchParams } from 'expo-router'
import { useContext } from 'react'
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View } from 'react-native'

const ProductDetails = () => {
    const { products, loading } = useContext(ProductContext)
    const { id } = useLocalSearchParams()
    const { addToCart } = useCart()

    if (loading) return <ActivityIndicator size="large" />

    const product = products.find(p => String(p.id) === String(id))
    if (!product) return <Text>Ürün bulunamadı</Text>

    return (
        <LinearGradient
            colors={['#ff4b5c', '#d63384', '#7b2cbf']}
            style={styles.container}
        >
            <View style={styles.card}>
                <Image source={{ uri: product.imageUrl }} style={styles.image} />

                <Text style={styles.title}>{product.title}</Text>
                <Text style={styles.price}>₺{product.price}</Text>
                <Text style={styles.description}>{product.description}</Text>

                <Pressable
                    onPress={() => addToCart(product)}
                    style={({ pressed }) => [
                        styles.button,
                        { opacity: pressed ? 0.6 : 1 }
                    ]}
                >
                    <Text style={styles.buttonText}>SEPETE EKLE</Text>
                </Pressable>
            </View>
        </LinearGradient>
    )
}

export default ProductDetails
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 24,
    },

    card: {
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderRadius: 28,
        padding: 24,
    },

    image: {
        width: '100%',
        height: 260,
        borderRadius: 24,
        marginBottom: 20,
    },

    title: {
        color: '#fff',
        fontSize: 26,
        fontWeight: 'bold',
        textAlign: 'center',
    },

    price: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        marginVertical: 10,
    },

    description: {
        color: '#e5e5e5',
        fontSize: 15,
        textAlign: 'center',
        marginBottom: 20,
    },

    button: {
        backgroundColor: 'rgba(0,0,0,0.35)',
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
    },

    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
})
