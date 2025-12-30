import { LinearGradient } from 'expo-linear-gradient'
import { Link, useRouter } from 'expo-router'
import { useContext, useState } from 'react'
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import { userContext } from '../../contexts/userContext'


const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const { signIn } = useContext(userContext)
    const route = useRouter()

    const handleSignIn = async () => {
        if (!email || !password) {
            Alert.alert('Email ve şifre zorunlu');
            return;
        }

        try {
            const res = await signIn(email, password);
            if (res) {
                route.replace('/(tabs)'); // veya /(tabs)
            }
        } catch (error) {
            Alert.alert(error.message);
        }
    }


    return (
        <LinearGradient
            colors={['#ff4b2b', '#8e2de2']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.container}
        >
            <View style={styles.content}>
                <Text style={styles.title}>sign in</Text>

                <TextInput
                    placeholder="Email"
                    keyboardType='email-address'
                    autoCapitalize="none"
                    placeholderTextColor="#666"
                    value={email}
                    onChangeText={setEmail}
                    style={styles.input}
                />

                <TextInput
                    placeholder="Password"
                    placeholderTextColor="#666"
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                    style={styles.input}
                />

                <Pressable style={styles.button} onPress={handleSignIn}>
                    <Text style={styles.buttonText}>LOGIN</Text>
                </Pressable>
                <Link href='/signup' style={styles.link}>
                    <Text>Regsiter Instead</Text>
                </Link>
            </View>
        </LinearGradient>
    )
}

export default Login

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 24,
    },

    content: {
        width: '100%',
    },

    link: {
        textAlign: 'center',
        fontSize: 18,
        marginBottom: 30,
        marginTop: 30
    },

    title: {
        color: '#fff',
        fontSize: 36,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 50,
        textTransform: 'lowercase',
    },

    input: {
        backgroundColor: 'rgba(255,255,255,0.9)',
        height: 56,
        borderRadius: 28,
        paddingHorizontal: 24,
        fontSize: 16,
        marginBottom: 20,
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
