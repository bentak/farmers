import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Button } from '../../shared/components/Button';
import { Input } from '../../shared/components/Input';
import { useAuth } from '../context/AuthContext';

export default function LoginScreen() {
  const router = useRouter();
  const { login, loading } = useAuth();
  
  const [form, setForm] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!form.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!form.password) {
      newErrors.password = 'Password is required';
    } else if (form.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    
    const result = await login(form.email, form.password);
    
    if (result.success) {
      // Navigation handled by AuthLayout redirect
    } else {
      setErrors({ general: result.error });
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Logo */}
        <View style={styles.logoContainer}>
          <View style={styles.logoBackground}>
            <Text style={styles.logoEmoji}>🏍️</Text>
          </View>
          <Text style={styles.appName}>BikerLife</Text>
          <Text style={styles.appTagline}>
            Connect with bikers worldwide
          </Text>
        </View>

        {/* Form */}
        <View style={styles.formContainer}>
          <Text style={styles.welcomeText}>
            Welcome Back
          </Text>

          {errors.general && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>
                {errors.general}
              </Text>
            </View>
          )}

          <Input
            label="Email Address"
            placeholder="you@example.com"
            value={form.email}
            onChangeText={(text) => setForm({ ...form, email: text })}
            error={errors.email}
            leftIcon={<Text style={styles.inputIcon}>📧</Text>}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Input
            label="Password"
            placeholder="Enter your password"
            value={form.password}
            onChangeText={(text) => setForm({ ...form, password: text })}
            error={errors.password}
            leftIcon={<Text style={styles.inputIcon}>🔒</Text>}
            secureTextEntry
          />

          <TouchableOpacity
            style={styles.forgotPasswordLink}
            onPress={() => router.push('/forgot-password')}
          >
            <Text style={styles.linkText}>
              Forgot Password?
            </Text>
          </TouchableOpacity>

          <Button
            title="Sign In"
            onPress={handleSubmit}
            loading={loading}
            size="lg"
            style={styles.signInButton}
          />

          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or continue with</Text>
            <View style={styles.dividerLine} />
          </View>

          <Button
            title="Continue with Google"
            variant="outline"
            leftIcon={<Text style={styles.socialIcon}>G</Text>}
            style={styles.socialButton}
          />
          
          <Button
            title="Continue with Apple"
            variant="outline"
            leftIcon={<Text style={styles.socialIcon}>🍎</Text>}
            style={styles.appleButton}
          />
        </View>

        {/* Sign Up Link */}
        <View style={styles.signupContainer}>
          <Text style={styles.signupText}>
            Don't have an account?{' '}
          </Text>
          <TouchableOpacity onPress={() => router.push('/auth/register')}>
            <Text style={styles.signupLink}>
              Sign up
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoBackground: {
    width: 96,
    height: 96,
    backgroundColor: 'white',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    // Gradient background (React Native doesn't have native gradients)
    // You might want to use a gradient library like 'react-native-linear-gradient'
    // For now, using a solid color that matches your design
    backgroundColor: '#2563eb', // primary-600 equivalent
  },
  logoEmoji: {
    fontSize: 48,
    color: 'white',
  },
  appName: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#171717', // neutral-900
    marginBottom: 8,
  },
  appTagline: {
    color: '#737373', // neutral-500
    textAlign: 'center',
  },
  formContainer: {
    marginBottom: 32,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#171717', // neutral-900
    marginBottom: 24,
  },
  errorContainer: {
    backgroundColor: '#fef2f2', // red-50
    borderWidth: 1,
    borderColor: '#fecaca', // red-200
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  errorText: {
    color: '#dc2626', // danger/red-600
    fontSize: 14,
    textAlign: 'center',
  },
  inputIcon: {
    color: '#737373', // neutral-500
  },
  forgotPasswordLink: {
    alignSelf: 'flex-end',
    marginBottom: 24,
  },
  linkText: {
    color: '#2563eb', // primary-600
    fontWeight: '500',
  },
  signInButton: {
    width: '100%',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 32,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#e5e5e5', // neutral-200
  },
  dividerText: {
    paddingHorizontal: 16,
    color: '#737373', // neutral-500
  },
  socialButton: {
    width: '100%',
    marginBottom: 12,
  },
  appleButton: {
    width: '100%',
  },
  socialIcon: {
    fontSize: 18,
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  signupText: {
    color: '#525252', // neutral-600
  },
  signupLink: {
    color: '#2563eb', // primary-600
    fontWeight: '600',
  },
});