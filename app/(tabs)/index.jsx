import { ProductContext } from '@/contexts/productContext'
import { LinearGradient } from 'expo-linear-gradient'
import { useRouter } from 'expo-router'
import { useContext } from 'react'
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text
} from 'react-native'

const Index = () => {
  const { products, loading } = useContext(ProductContext)
  const router = useRouter()

  if (loading) {
    return <ActivityIndicator size="large" />
  }

  return (
    <LinearGradient
      colors={['#ff4b5c', '#d63384', '#7b2cbf']}
      style={styles.container}
    >
      <FlatList
        data={products}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [
              styles.card,
              { opacity: pressed ? 0.7 : 1 },
            ]}
            onPress={() => router.push(`/(product)/${item.id}`)}
          >
            <Image source={{ uri: item.imageUrl }} style={styles.image} />

            <Text numberOfLines={1} style={styles.title}>
              {item.title}
            </Text>

            <Text style={styles.price}>₺{item.price}</Text>
          </Pressable>
        )}
      />
    </LinearGradient>
  )
}

export default Index
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  list: {
    padding: 16,
  },

  row: {
    justifyContent: 'space-between',
  },

  card: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 24,
    padding: 12,
    width: '48%',
    marginBottom: 16,
  },

  image: {
    width: '100%',
    height: 140,
    borderRadius: 18,
    marginBottom: 10,
  },

  title: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  price: {
    color: '#e5e5e5',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 4,
  },
})

