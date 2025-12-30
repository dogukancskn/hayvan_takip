import { useCart } from '@/contexts/cartContext'
import { Ionicons } from '@expo/vector-icons'
import { LinearGradient } from 'expo-linear-gradient'
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native'

const Cart = () => {

  const {
    cartItems,
    removeFromCart,
    increase,
    decrease,
    totalPrice, } = useCart()

  if (cartItems.length === 0) {
    return (
      <LinearGradient
        colors={['#ff4b5c', '#d63384', '#7b2cbf']}
        style={styles.emptyContainer}
      >
        <Ionicons name="cart-outline" size={80} color="#fff" />
        <Text style={styles.emptyText}>Sepetiniz boş</Text>
      </LinearGradient>
    )
  }
  return (
    <LinearGradient
      colors={['#ff4b5c', '#d63384', '#7b2cbf']}
      style={styles.container}
    >
      <FlatList
        data={cartItems}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.imageUrl }} style={styles.image} />

            <View style={styles.info}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.price}>₺{item.price}</Text>

              <View style={styles.quantityRow}>
                <Pressable
                  style={styles.qtyBtn}
                  onPress={() => decrease(item.id)}
                >
                  <Ionicons name="remove" size={18} color="#fff" />
                </Pressable>

                <Text style={styles.qty}>{item.quantity}</Text>

                <Pressable
                  style={styles.qtyBtn}
                  onPress={() => increase(item.id)}
                >
                  <Ionicons name="add" size={18} color="#fff" />
                </Pressable>
              </View>
            </View>

            <Pressable
              onPress={() => removeFromCart(item.id)}
              style={styles.removeBtn}
            >
              <Ionicons name="trash-outline" size={20} color="#fff" />
            </Pressable>
          </View>
        )}
      />

      {/* Bottom Bar */}
      <View style={styles.footer}>
        <Text style={styles.totalText}>Toplam</Text>
        <Text style={styles.totalPrice}>₺{totalPrice.toFixed(2)}</Text>

        <Pressable
          style={({ pressed }) => [
            styles.checkoutBtn,
            { opacity: pressed ? 0.6 : 1 },
          ]}
        >
          <Text style={styles.checkoutText}>ÖDEMEYE GEÇ</Text>
        </Pressable>
      </View>
    </LinearGradient>
  )
}

export default Cart

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 16,
  },

  list: {
    padding: 16,
    paddingBottom: 160,
  },

  card: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 24,
    padding: 12,
    marginBottom: 16,
    alignItems: 'center',
  },

  image: {
    width: 80,
    height: 80,
    borderRadius: 16,
  },

  info: {
    flex: 1,
    marginLeft: 12,
  },

  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  price: {
    color: '#e5e5e5',
    fontSize: 14,
    marginVertical: 4,
  },

  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },

  qtyBtn: {
    backgroundColor: 'rgba(0,0,0,0.35)',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },

  qty: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginHorizontal: 12,
  },

  removeBtn: {
    padding: 8,
  },

  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.45)',
    padding: 20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },

  totalText: {
    color: '#e5e5e5',
    fontSize: 14,
    textAlign: 'center',
  },

  totalPrice: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 6,
  },

  checkoutBtn: {
    backgroundColor: '#ff4b5c',
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  checkoutText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
})
