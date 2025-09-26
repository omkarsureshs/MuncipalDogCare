// src/screens/RegisterScreen.js
import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  ActivityIndicator,
  Keyboard,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';

const RegisterScreen = ({ navigation }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    phoneNumber: '',
    address: '',
    role: 'USER',
  });
  
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const roles = {
    USER: { 
      name: 'Citizen', 
      icon: 'user', 
      color: '#3182ce',
      description: 'Report issues and track community problems'
    },
  };

  const handleInputChange = useCallback((field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);

  const validateForm = () => {
    const { fullName, email, username, password, confirmPassword, phoneNumber, address } = formData;

    if (!fullName.trim()) {
      Alert.alert('Validation Error', 'Please enter your full name');
      return false;
    }

    if (!email.trim()) {
      Alert.alert('Validation Error', 'Please enter your email address');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Validation Error', 'Please enter a valid email address');
      return false;
    }

    if (!username.trim()) {
      Alert.alert('Validation Error', 'Please choose a username');
      return false;
    }

    if (username.length < 3) {
      Alert.alert('Validation Error', 'Username must be at least 3 characters long');
      return false;
    }

    if (!password) {
      Alert.alert('Validation Error', 'Please enter a password');
      return false;
    }

    if (password.length < 6) {
      Alert.alert('Validation Error', 'Password must be at least 6 characters long');
      return false;
    }

    if (password !== confirmPassword) {
      Alert.alert('Validation Error', 'Passwords do not match');
      return false;
    }

    if (!phoneNumber.trim()) {
      Alert.alert('Validation Error', 'Please enter your phone number');
      return false;
    }

    if (!address.trim()) {
      Alert.alert('Validation Error', 'Please enter your address');
      return false;
    }

    return true;
  };

  const handleRegister = async () => {
    Keyboard.dismiss();
    if (!validateForm()) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const userData = {
        ...formData,
        id: Math.random().toString(36).substr(2, 9),
        registeredAt: new Date().toISOString(),
      };

      Alert.alert(
        'Registration Successful',
        `Welcome to PAWSuserData.fullName}! Your ${roles[userData.role].name.toLowerCase()} account has been created.`,
        [
          {
            text: 'Continue to Login',
            onPress: () => navigation.navigate('Login', { 
              preFilledUsername: userData.username,
              selectedRole: userData.role 
            })
          }
        ]
      );
    }, 2000);
  };

  const RoleSelector = () => (
    <View style={styles.roleSelector}>
      <Text style={styles.roleSelectorTitle}>Select Account Type</Text>
      <View style={styles.roleButtons}>
        {Object.entries(roles).map(([key, role]) => (
          <TouchableOpacity
            key={key}
            style={[
              styles.roleButton,
              formData.role === key && [styles.roleButtonActive, { backgroundColor: role.color }],
            ]}
            onPress={() => handleInputChange('role', key)}
          >
            <View style={[styles.roleButtonIcon, { backgroundColor: formData.role === key ? 'rgba(255,255,255,0.2)' : role.color }]}>
              <Feather
                name={role.icon}
                size={20}
                color={formData.role === key ? '#ffffff' : '#ffffff'}
              />
            </View>
            <View style={styles.roleButtonContent}>
              <Text style={[styles.roleButtonTitle, { color: formData.role === key ? '#ffffff' : '#2d3748' }]}>
                {role.name}
              </Text>
              <Text style={[styles.roleButtonDesc, { color: formData.role === key ? 'rgba(255,255,255,0.8)' : '#718096' }]}>
                {role.description}
              </Text>
            </View>
            {formData.role === key && (
              <Feather name="check-circle" size={20} color="#ffffff" />
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const InputField = useCallback(({ 
    icon, 
    placeholder, 
    value, 
    onChangeText, 
    secureTextEntry = false, 
    showEyeIcon = false, 
    onToggleVisibility, 
    keyboardType = 'default', 
    autoCapitalize = 'none',
    returnKeyType = 'next',
    onSubmitEditing
  }) => (
    <View style={styles.inputContainer}>
      <Feather name={icon} size={20} color="#718096" style={styles.inputIcon} />
      <TextInput
        style={styles.textInput}
        placeholder={placeholder}
        placeholderTextColor="#a0aec0"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        returnKeyType={returnKeyType}
        onSubmitEditing={onSubmitEditing}
        enablesReturnKeyAutomatically
        blurOnSubmit={false}
      />
      {showEyeIcon && (
        <TouchableOpacity style={styles.eyeIcon} onPress={onToggleVisibility}>
          <Feather
            name={secureTextEntry ? 'eye' : 'eye-off'}
            size={20}
            color="#718096"
          />
        </TouchableOpacity>
      )}
    </View>
  ), []);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
    >
      <StatusBar barStyle="light-content" backgroundColor="#1a365d" />
      
      <LinearGradient
        colors={['#1a365d', '#2d3748', '#4a5568']}
        style={styles.gradient}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header with Logo */}
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Feather name="arrow-left" size={24} color="#ffffff" />
            </TouchableOpacity>
            <View style={styles.logoContainer}>
              <View style={styles.logo}>
                <Feather name="shield" size={32} color="#ffffff" />
              </View>
              <Text style={styles.appName}>CivicCare</Text>
              <Text style={styles.tagline}>Community Issue Management</Text>
            </View>
            <View style={styles.placeholder} />
          </View>

          {/* Registration Status Indicator */}
          <View style={styles.statusIndicator}>
            <View style={styles.statusIconContainer}>
              <Feather name="user-plus" size={18} color="#ffffff" />
            </View>
            <View style={styles.statusContent}>
              <Text style={styles.statusTitle}>Creating New Account</Text>
              <Text style={styles.statusSubtitle}>
                Registering as {roles[formData.role].name} • Step 1 of 1
              </Text>
            </View>
          </View>

          {/* Form Container */}
          <View style={styles.formContainer}>
            <Text style={styles.welcomeTitle}>Join CivicCare</Text>
            <Text style={styles.welcomeSubtitle}>
              Create your account to start managing community issues
            </Text>

            {/* Role Selection */}
            <RoleSelector />

            {/* Input Fields */}
            <View style={styles.inputSection}>
              <Text style={styles.sectionTitle}>Personal Information</Text>
              
              <InputField
                icon="user"
                placeholder="Full Name"
                value={formData.fullName}
                onChangeText={(value) => handleInputChange('fullName', value)}
                autoCapitalize="words"
              />

              <InputField
                icon="mail"
                placeholder="Email Address"
                value={formData.email}
                onChangeText={(value) => handleInputChange('email', value)}
                keyboardType="email-address"
              />

              <InputField
                icon="at-sign"
                placeholder="Username"
                value={formData.username}
                onChangeText={(value) => handleInputChange('username', value)}
              />

              <InputField
                icon="phone"
                placeholder="Phone Number"
                value={formData.phoneNumber}
                onChangeText={(value) => handleInputChange('phoneNumber', value)}
                keyboardType="phone-pad"
              />

              <InputField
                icon="map-pin"
                placeholder="Address"
                value={formData.address}
                onChangeText={(value) => handleInputChange('address', value)}
                autoCapitalize="words"
              />
            </View>

            <View style={styles.inputSection}>
              <Text style={styles.sectionTitle}>Security</Text>
              
              <InputField
                icon="lock"
                placeholder="Password"
                value={formData.password}
                onChangeText={(value) => handleInputChange('password', value)}
                secureTextEntry={!showPassword}
                showEyeIcon={true}
                onToggleVisibility={() => setShowPassword(!showPassword)}
              />

              <InputField
                icon="lock"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChangeText={(value) => handleInputChange('confirmPassword', value)}
                secureTextEntry={!showConfirmPassword}
                showEyeIcon={true}
                onToggleVisibility={() => setShowConfirmPassword(!showConfirmPassword)}
                returnKeyType="done"
                onSubmitEditing={Keyboard.dismiss}
              />
            </View>

            {/* Terms Notice */}
            <View style={styles.termsNotice}>
              <Feather name="info" size={16} color="#718096" />
              <Text style={styles.termsText}>
                By registering, you agree to our Terms of Service and Privacy Policy
              </Text>
            </View>

            {/* Register Button */}
            <TouchableOpacity
              style={[styles.registerButton, loading && styles.registerButtonDisabled]}
              onPress={handleRegister}
              disabled={loading}
            >
              {loading ? (
                <View style={styles.loadingContent}>
                  <ActivityIndicator color="#ffffff" size="small" />
                  <Text style={styles.loadingText}>Creating Account...</Text>
                </View>
              ) : (
                <View style={styles.buttonContent}>
                  <Feather name="user-plus" size={20} color="#ffffff" />
                  <Text style={styles.buttonText}>Create {roles[formData.role].name} Account</Text>
                </View>
              )}
            </TouchableOpacity>

            {/* Login Link */}
            <TouchableOpacity
              style={styles.loginLink}
              onPress={() => navigation.navigate('Login')}
            >
              <Text style={styles.loginText}>
                Already have an account? Sign In
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  gradient: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Platform.OS === 'ios' ? 50 : 30,
    paddingBottom: 20,
  },
  backButton: {
    padding: 10,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10,
  },
  logoContainer: {
    alignItems: 'center',
    flex: 1,
  },
  logo: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  tagline: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
  },
  placeholder: {
    width: 40,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  statusIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  statusContent: {
    flex: 1,
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 2,
  },
  statusSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
  },
  formContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    marginBottom: 30,
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2d3748',
    textAlign: 'center',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#718096',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22,
  },
  roleSelector: {
    marginBottom: 24,
  },
  roleSelectorTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: 16,
    textAlign: 'center',
  },
  roleButtons: {
    gap: 12,
  },
  roleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f7fafc',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  roleButtonActive: {
    borderColor: 'transparent',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  roleButtonIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  roleButtonContent: {
    flex: 1,
  },
  roleButtonTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  roleButtonDesc: {
    fontSize: 12,
    lineHeight: 16,
  },
  inputSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: 12,
    paddingLeft: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f7fafc',
    borderRadius: 12,
    marginBottom: 12,
    paddingHorizontal: 16,
    height: 56,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  inputIcon: {
    marginRight: 12,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: '#2d3748',
  },
  eyeIcon: {
    padding: 8,
  },
  termsNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f7fafc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
  },
  termsText: {
    flex: 1,
    fontSize: 12,
    color: '#718096',
    marginLeft: 8,
    lineHeight: 16,
  },
  registerButton: {
    backgroundColor: '#3182ce',
    borderRadius: 12,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#3182ce',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    marginBottom: 16,
  },
  registerButtonDisabled: {
    backgroundColor: '#a0aec0',
    elevation: 0,
    shadowOpacity: 0,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  loadingContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loadingText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 12,
  },
  loginLink: {
    alignItems: 'center',
    padding: 12,
  },
  loginText: {
    color: '#3182ce',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default RegisterScreen;