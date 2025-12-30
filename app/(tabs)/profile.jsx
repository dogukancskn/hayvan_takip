import { LinearGradient } from 'expo-linear-gradient'
import { useRouter } from 'expo-router'
import { useContext } from 'react'
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native'
import { userContext } from '../../contexts/userContext'

const Profile = () => {

    const { user, logout } = useContext(userContext)
    const router = useRouter()

    const handleLogout = async () => {
        Alert.alert(
            'Çıkış Yap',
            'Oturumu kapatmak istiyor musun?',
            [
                { text: 'İptal', style: 'cancel' },
                {
                    text: 'Çıkış Yap',
                    style: 'destructive',
                    onPress: async () => {
                        await logout()
                        router.replace('/login')
                    }
                }
            ]
        )
    }

    return (
        <LinearGradient
            colors={['#ff4b2b', '#8e2de2']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.container}
        >
            <View style={styles.content}>

                <Text style={styles.title}>profile</Text>

                <View style={styles.card}>
                    <Text style={styles.label}>Email</Text>
                    <Text style={styles.value}>{user?.email}</Text>
                </View>

                <Pressable style={styles.button} onPress={handleLogout}>
                    <Text style={styles.buttonText}>LOG OUT</Text>
                </Pressable>

            </View>
        </LinearGradient>
    )
}

export default Profile
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 24,
    },

    content: {
        width: '100%',
    },

    title: {
        color: '#fff',
        fontSize: 36,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 40,
        textTransform: 'lowercase',
    },

    card: {
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderRadius: 20,
        padding: 20,
        marginBottom: 30,
    },

    label: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 14,
        marginBottom: 6,
        letterSpacing: 1,
    },

    value: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },

    button: {
        backgroundColor: 'rgba(0,0,0,0.35)',
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
    },

    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
})
