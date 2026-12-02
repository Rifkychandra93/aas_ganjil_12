import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SHADOWS } from '../constants/theme';
import { Header } from '../components/Header';
import { useAuth } from '../context/AuthContext';

export const ProfileScreen = ({ navigation }: any) => {
  const { user, logout, refreshUser } = useAuth();
  const [refreshing, setRefreshing] = useState(false);

  const handleRefreshProfile = async () => {
    if (!user) return;
    setRefreshing(true);
    try {
      await refreshUser();
    } finally {
      setRefreshing(false);
    }
  };

  const handleLogout = () => {
    Alert.alert('Konfirmasi Keluar', 'Apakah Anda yakin ingin keluar dari akun?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Keluar',
        style: 'destructive',
        onPress: async () => {
          await logout();
        },
      },
    ]);
  };

  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : null;

  return (
    <View style={styles.container}>
      <Header title="Profil" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          user ? (
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefreshProfile}
              colors={[COLORS.primary]}
              tintColor={COLORS.primary}
            />
          ) : undefined
        }
      >
        {user ? (
          <>
            <View style={styles.profileHeaderCard}>
              <View style={styles.avatarLarge}>
                <Text style={styles.avatarLargeText}>
                  {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </Text>
              </View>
              <Text style={styles.userName}>{user.name}</Text>
              <Text style={styles.userEmail}>{user.email}</Text>
              <View style={styles.roleBadge}>
                <Ionicons name="shield-checkmark" size={13} color={COLORS.primaryDark} />
                <Text style={styles.roleText}>{user.role || 'CUSTOMER'}</Text>
              </View>
            </View>

            <View style={styles.sectionCard}>
              <Text style={styles.sectionHeaderLabel}>INFORMASI AKUN</Text>

              <View style={styles.infoRow}>
                <View style={styles.iconCircle}>
                  <Ionicons name="person-outline" size={18} color={COLORS.primary} />
                </View>
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Nama Lengkap</Text>
                  <Text style={styles.infoValue}>{user.name}</Text>
                </View>
              </View>

              <View style={styles.infoRow}>
                <View style={styles.iconCircle}>
                  <Ionicons name="mail-outline" size={18} color={COLORS.primary} />
                </View>
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Alamat Email</Text>
                  <Text style={styles.infoValue}>{user.email}</Text>
                </View>
              </View>

              <View style={[styles.infoRow, !joinedDate && styles.lastRow]}>
                <View style={styles.iconCircle}>
                  <Ionicons name="ribbon-outline" size={18} color={COLORS.primary} />
                </View>
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Tipe Akun</Text>
                  <Text style={styles.infoValue}>{user.role || 'CUSTOMER'}</Text>
                </View>
              </View>

              {joinedDate && (
                <View style={[styles.infoRow, styles.lastRow]}>
                  <View style={styles.iconCircle}>
                    <Ionicons name="calendar-outline" size={18} color={COLORS.primary} />
                  </View>
                  <View style={styles.infoContent}>
                    <Text style={styles.infoLabel}>Bergabung Sejak</Text>
                    <Text style={styles.infoValue}>{joinedDate}</Text>
                  </View>
                </View>
              )}
            </View>

            <View style={styles.sectionCard}>
              <Text style={styles.sectionHeaderLabel}>AKTIVITAS SAYA</Text>

              <TouchableOpacity
                onPress={() => navigation.navigate('MyTickets')}
                style={styles.menuItem}
              >
                <View style={styles.iconCircle}>
                  <Ionicons name="ticket-outline" size={18} color={COLORS.primary} />
                </View>
                <Text style={styles.menuLabel}>Tiket Saya</Text>
                <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => navigation.navigate('Home')}
                style={styles.menuItem}
              >
                <View style={styles.iconCircle}>
                  <Ionicons name="musical-notes-outline" size={18} color={COLORS.primary} />
                </View>
                <Text style={styles.menuLabel}>Jelajahi Konser</Text>
                <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleRefreshProfile}
                style={[styles.menuItem, styles.lastRow]}
              >
                <View style={styles.iconCircle}>
                  <Ionicons name="refresh-outline" size={18} color={COLORS.primary} />
                </View>
                <Text style={styles.menuLabel}>Muat Ulang Data Profil</Text>
                <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
              </TouchableOpacity>
            </View>

            <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
              <Ionicons name="log-out-outline" size={18} color={COLORS.danger} />
              <Text style={styles.logoutText}>Keluar dari Akun</Text>
            </TouchableOpacity>
          </>
        ) : (
          <View style={styles.guestCard}>
            <View style={styles.guestAvatar}>
              <Ionicons name="person-outline" size={42} color={COLORS.primary} />
            </View>
            <Text style={styles.guestTitle}>Belum Masuk Akun</Text>
            <Text style={styles.guestDesc}>
              Masuk atau daftar akun Concertify untuk memesan tiket konser dan melihat e-tiket Anda.
            </Text>

            <TouchableOpacity
              onPress={() => navigation.navigate('Login')}
              style={styles.loginBtnPrimary}
            >
              <Ionicons name="log-in-outline" size={18} color={COLORS.white} />
              <Text style={styles.loginBtnPrimaryText}>Masuk ke Akun</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => navigation.navigate('Register')}
              style={styles.registerBtnOutline}
            >
              <Ionicons name="person-add-outline" size={18} color={COLORS.primary} />
              <Text style={styles.registerBtnOutlineText}>Daftar Akun Baru</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: 16,
    gap: 14,
    paddingBottom: 40,
  },
  profileHeaderCard: {
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingVertical: 26,
    paddingHorizontal: 20,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.md,
  },
  avatarLarge: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    ...SHADOWS.sm,
  },
  avatarLargeText: {
    fontSize: 34,
    fontWeight: '800',
    color: COLORS.white,
  },
  userName: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
    textAlign: 'center',
  },
  userEmail: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 4,
    textAlign: 'center',
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: COLORS.primaryBackground,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 9999,
    marginTop: 12,
  },
  roleText: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.primaryDark,
    letterSpacing: 0.4,
  },
  sectionCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.sm,
  },
  sectionHeaderLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.textMuted,
    letterSpacing: 0.6,
    marginBottom: 10,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
    gap: 12,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primaryBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
    gap: 12,
  },
  menuLabel: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  lastRow: {
    borderBottomWidth: 0,
    paddingBottom: 2,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.dangerLight,
    borderWidth: 1,
    borderColor: COLORS.dangerBorder,
    paddingVertical: 14,
    borderRadius: 16,
    gap: 8,
    marginTop: 4,
  },
  logoutText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.danger,
  },
  guestCard: {
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: 26,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: 12,
    ...SHADOWS.md,
  },
  guestAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primaryBackground,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  guestTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.text,
  },
  guestDesc: {
    fontSize: 13,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 22,
    lineHeight: 19,
  },
  loginBtnPrimary: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    paddingVertical: 13,
    borderRadius: 14,
    gap: 8,
    marginBottom: 10,
    ...SHADOWS.sm,
  },
  loginBtnPrimaryText: {
    color: COLORS.white,
    fontWeight: '800',
    fontSize: 14,
  },
  registerBtnOutline: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    paddingVertical: 12,
    borderRadius: 14,
    gap: 8,
  },
  registerBtnOutlineText: {
    color: COLORS.primary,
    fontWeight: '800',
    fontSize: 14,
  },
});
