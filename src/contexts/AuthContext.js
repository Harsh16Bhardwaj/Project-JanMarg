'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signInWithPhoneNumber,
  signInWithPopup,
  GoogleAuthProvider,
  RecaptchaVerifier,
  signOut,
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { auth } from '@/lib/firebase';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Listen to auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    
    return unsubscribe;
  }, []);

  // Get current user's token
  const getToken = async () => {
    if (!user) return null;
    try {
      return await user.getIdToken();
    } catch (error) {
      console.error('Error getting token:', error);
      return null;
    }
  };

  // Email/Password Login
  const loginWithEmail = async (email, password) => {
    try {
      setError(null);
      const result = await signInWithEmailAndPassword(auth, email, password);
      return result.user;
    } catch (error) {
      const errorMessage = getAuthErrorMessage(error.code);
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  };

  // Email/Password Register
  const registerWithEmail = async (email, password, userData = {}) => {
    try {
      setError(null);
      const result = await createUserWithEmailAndPassword(auth, email, password);
      
      // Update display name
      if (userData.fullName) {
        await updateProfile(result.user, {
          displayName: userData.fullName
        });
      }

      // Create user in database via API
      const token = await result.user.getIdToken();
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          firebaseUid: result.user.uid,
          email: result.user.email,
          fullName: userData.fullName || '',
          phone: userData.phone || '',
          role: userData.role || 'citizen',
          address: userData.address || '',
          aadhaarNumber: userData.aadhaarNumber || '',
          slug: userData.slug || '',
          department: userData.department || '',
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to create user profile');
      }

      return result.user;
    } catch (error) {
      const errorMessage = getAuthErrorMessage(error.code) || error.message;
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  };

  // Phone Login (requires setup)
  const loginWithPhone = async (phoneNumber, recaptchaVerifier) => {
    try {
      setError(null);
      const confirmationResult = await signInWithPhoneNumber(auth, phoneNumber, recaptchaVerifier);
      return confirmationResult; // User needs to enter verification code
    } catch (error) {
      const errorMessage = getAuthErrorMessage(error.code);
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  };

  // Google Login
  const loginWithGoogle = async () => {
    try {
      setError(null);
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      
      // Check if user exists in database, if not create them
      const token = await result.user.getIdToken();
      try {
        // Try to fetch user profile
        const response = await fetch('/api/userinfo', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        
        if (response.status === 404) {
          // User doesn't exist in DB, create them
          await fetch('/api/auth/register', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify({
              firebaseUid: result.user.uid,
              email: result.user.email,
              fullName: result.user.displayName || '',
              phone: result.user.phoneNumber || '',
              role: 'citizen', // Default role for Google sign-up
              slug: result.user.email.split('@')[0], // Generate slug from email
            }),
          });
        }
      } catch (apiError) {
        console.warn('API call failed during Google login:', apiError);
      }
      
      return result.user;
    } catch (error) {
      const errorMessage = getAuthErrorMessage(error.code);
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  };

  // Setup reCAPTCHA for phone auth
  const setupRecaptcha = (elementId) => {
    return new RecaptchaVerifier(auth, elementId, {
      size: 'invisible',
      callback: () => {
        console.log('reCAPTCHA solved');
      }
    });
  };

  // Logout
  const logout = async () => {
    try {
      setError(null);
      await signOut(auth);
    } catch (error) {
      const errorMessage = 'Failed to sign out';
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  };

  // Check if user is authenticated
  const isAuthenticated = () => !!user;

  // Helper function for auth error messages
  const getAuthErrorMessage = (errorCode) => {
    switch (errorCode) {
      case 'auth/user-not-found':
        return 'No account found with this email address.';
      case 'auth/wrong-password':
        return 'Incorrect password.';
      case 'auth/email-already-in-use':
        return 'An account with this email already exists.';
      case 'auth/weak-password':
        return 'Password should be at least 6 characters.';
      case 'auth/invalid-email':
        return 'Invalid email address.';
      case 'auth/too-many-requests':
        return 'Too many failed attempts. Please try again later.';
      case 'auth/network-request-failed':
        return 'Network error. Please check your connection.';
      case 'auth/popup-closed-by-user':
        return 'Sign-in popup was closed before completion.';
      case 'auth/popup-blocked':
        return 'Sign-in popup was blocked by the browser.';
      case 'auth/invalid-phone-number':
        return 'Invalid phone number format.';
      case 'auth/missing-phone-number':
        return 'Phone number is required.';
      default:
        return 'Authentication failed. Please try again.';
    }
  };

  const value = {
    user,
    loading,
    error,
    loginWithEmail,
    registerWithEmail,
    loginWithPhone,
    loginWithGoogle,
    setupRecaptcha,
    logout,
    getToken,
    isAuthenticated,
    setError,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthProvider, useAuth };