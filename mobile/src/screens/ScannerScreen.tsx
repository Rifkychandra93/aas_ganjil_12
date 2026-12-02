import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Linking,
  Alert,
} from 'react-native';
import { CameraView, useCameraPermissions, BarcodeScanningResult } from 'expo-camera';
import { useIsFocused } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SHADOWS } from '../constants/theme';
import { Header } from '../components/Header';
import { orderService } from '../services/order.service';
import { useAuth } from '../context/AuthContext';

interface ScanOutcome {
  status: 'success' | 'error';
  message: string;
  data?: {
    ticketCode: string;
    customer?: string;
    event?: string;
    category?: string;
  };
}

export const ScannerScreen = () => {
  const { logout } = useAuth();
  const isFocused = useIsFocused();
  const [permission, requestPermission] = useCameraPermissions();
  const [isScanning, setIsScanning] = useState(true);
  const [loading, setLoading] = useState(false);
  const [torchOn, setTorchOn] = useState(false);
  const [scanResult, setScanResult] = useState<ScanOutcome | null>(null);
  const scanLockRef = useRef(false);

  useEffect(() => {
    if (permission && !permission.granted && permission.canAskAgain) {
      requestPermission();
    }
  }, [permission, requestPermission]);

  const handleBarCodeScanned = async (result: BarcodeScanningResult) => {
    const code = (result.data || '').trim();
    if (!code || scanLockRef.current || loading || !isScanning) return;

    scanLockRef.current = true;
    setIsScanning(false);
    setLoading(true);
    setScanResult(null);

    try {
      const res = await orderService.scanTicket(code);
      if (res.success) {
        setScanResult({
          status: 'success',
          message: res.message || 'Tiket Valid! Silakan Masuk.',
          data: res.data,
        });
      } else {
        setScanResult({
          status: 'error',
          message: res.message || 'Tiket Tidak Valid / Sudah Digunakan!',
        });
      }
    } catch (err: any) {
      const msg =
        err.response?.data?.message ||
        err.message ||
        'Tiket Tidak Valid / Sudah Digunakan!';
      setScanResult({
        status: 'error',
        message: msg,
      });
    } finally {
      setLoading(false);
    }
  };

  const resetScanner = () => {
    scanLockRef.current = false;
    setScanResult(null);
    setIsScanning(true);
  };

  const handleLogout = () => {
    Alert.alert('Konfirmasi Keluar', 'Apakah Anda yakin ingin keluar dari akun penjaga?', [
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

  const handleRequestCamera = async () => {
    if (permission && !permission.canAskAgain) {
      await Linking.openSettings();
      return;
    }
    await requestPermission();
  };

  return (
    <View style={styles.container}>
      <Header
        title="Scan Barcode"
        rightAction={
          <TouchableOpacity onPress={handleLogout} style={styles.logoutIconBtn}>
            <Ionicons name="log-out-outline" size={18} color={COLORS.danger} />
          </TouchableOpacity>
        }
      />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>Scan Tiket</Text>
              <Text style={styles.cardSubtitle}>
                Arahkan kamera ke QR Code atau Barcode pada tiket penonton
              </Text>
            </View>
            <View
              style={[
                styles.statusPill,
                isScanning
                  ? styles.statusPillActive
                  : loading
                  ? styles.statusPillLoading
                  : scanResult?.status === 'success'
                  ? styles.statusPillSuccess
                  : styles.statusPillError,
              ]}
            >
              <View
                style={[
                  styles.statusDot,
                  {
                    backgroundColor: isScanning
                      ? COLORS.success
                      : loading
                      ? COLORS.primary
                      : scanResult?.status === 'success'
                      ? COLORS.success
                      : COLORS.danger,
                  },
                ]}
              />
              <Text
                style={[
                  styles.statusPillText,
                  {
                    color: isScanning
                      ? COLORS.success
                      : loading
                      ? COLORS.primary
                      : scanResult?.status === 'success'
                      ? COLORS.success
                      : COLORS.danger,
                  },
                ]}
              >
                {isScanning ? 'Kamera Aktif' : loading ? 'Memproses' : 'Hasil Scan'}
              </Text>
            </View>
          </View>

          <View style={styles.cameraFrame}>
            {!permission ? (
              <View style={styles.centerBox}>
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text style={styles.centerText}>Memeriksa izin kamera...</Text>
              </View>
            ) : !permission.granted ? (
              <View style={styles.centerBox}>
                <Ionicons name="camera-outline" size={48} color={COLORS.primary} />
                <Text style={styles.permissionTitle}>Izin Kamera Diperlukan</Text>
                <Text style={styles.permissionDesc}>
                  Aplikasi membutuhkan akses kamera untuk memindai QR Code dan Barcode tiket pembeli.
                </Text>
                <TouchableOpacity onPress={handleRequestCamera} style={styles.permissionBtn}>
                  <Text style={styles.permissionBtnText}>
                    {permission.canAskAgain ? 'Izinkan Akses Kamera' : 'Buka Pengaturan'}
                  </Text>
                </TouchableOpacity>
              </View>
            ) : isScanning ? (
              <>
                {isFocused && (
                  <CameraView
                    style={StyleSheet.absoluteFill}
                    facing="back"
                    enableTorch={torchOn}
                    barcodeScannerSettings={{
                      barcodeTypes: ['qr', 'code128', 'code39', 'ean13', 'ean8'],
                    }}
                    onBarcodeScanned={handleBarCodeScanned}
                  />
                )}
                <View pointerEvents="none" style={styles.overlay}>
                  <View style={[styles.corner, styles.topLeft]} />
                  <View style={[styles.corner, styles.topRight]} />
                  <View style={[styles.corner, styles.bottomLeft]} />
                  <View style={[styles.corner, styles.bottomRight]} />
                </View>
                <TouchableOpacity
                  onPress={() => setTorchOn((prev) => !prev)}
                  style={styles.torchBtn}
                >
                  <Ionicons
                    name={torchOn ? 'flash' : 'flash-outline'}
                    size={20}
                    color={COLORS.white}
                  />
                </TouchableOpacity>
              </>
            ) : loading ? (
              <View style={styles.resultBox}>
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text style={styles.loadingText}>Memvalidasi tiket...</Text>
              </View>
            ) : scanResult?.status === 'success' ? (
              <View style={[styles.resultBox, { backgroundColor: COLORS.successLight }]}>
                <Ionicons name="checkmark-circle" size={58} color={COLORS.success} />
                <Text style={[styles.resultTitle, { color: COLORS.success }]}>
                  {scanResult.message}
                </Text>
                {scanResult.data && (
                  <View style={styles.detailCard}>
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Kode</Text>
                      <Text style={styles.detailCode}>{scanResult.data.ticketCode}</Text>
                    </View>
                    {scanResult.data.customer && (
                      <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Pembeli</Text>
                        <Text style={styles.detailValue}>{scanResult.data.customer}</Text>
                      </View>
                    )}
                    {scanResult.data.event && (
                      <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Event</Text>
                        <Text style={styles.detailValue}>{scanResult.data.event}</Text>
                      </View>
                    )}
                    {scanResult.data.category && (
                      <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Kategori</Text>
                        <Text style={[styles.detailValue, { color: COLORS.primary }]}>
                          {scanResult.data.category}
                        </Text>
                      </View>
                    )}
                  </View>
                )}
              </View>
            ) : (
              <View style={[styles.resultBox, { backgroundColor: COLORS.dangerLight }]}>
                <Ionicons name="close-circle" size={58} color={COLORS.danger} />
                <Text style={[styles.resultTitle, { color: COLORS.danger }]}>
                  {scanResult?.message || 'Tiket Tidak Valid'}
                </Text>
              </View>
            )}
          </View>

          {!isScanning && permission?.granted && (
            <TouchableOpacity
              onPress={resetScanner}
              disabled={loading}
              style={[styles.rescanBtn, loading && { opacity: 0.6 }]}
            >
              <Ionicons name="scan-outline" size={18} color={COLORS.white} />
              <Text style={styles.rescanBtnText}>Scan Tiket Berikutnya</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.hintBox}>
          <Ionicons name="information-circle-outline" size={20} color={COLORS.primary} />
          <Text style={styles.hintText}>
            Arahkan kamera langsung ke QR Code atau Barcode pada e-tiket pembeli. Tiket valid yang berhasil di-scan akan otomatis berubah status menjadi SUDAH DIGUNAKAN (USED).
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  logoutIconBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.dangerLight,
    borderWidth: 1,
    borderColor: COLORS.dangerBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: 16,
    gap: 14,
    paddingBottom: 32,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 16,
    ...SHADOWS.md,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  cardTitle: {
    fontSize: 19,
    fontWeight: '900',
    color: COLORS.text,
  },
  cardSubtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 3,
    lineHeight: 17,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 9999,
    borderWidth: 1,
  },
  statusPillActive: {
    backgroundColor: COLORS.successLight,
    borderColor: COLORS.successBorder,
  },
  statusPillLoading: {
    backgroundColor: COLORS.primaryBackground,
    borderColor: COLORS.primaryLightest,
  },
  statusPillSuccess: {
    backgroundColor: COLORS.successLight,
    borderColor: COLORS.successBorder,
  },
  statusPillError: {
    backgroundColor: COLORS.dangerLight,
    borderColor: COLORS.dangerBorder,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  statusPillText: {
    fontSize: 11,
    fontWeight: '800',
  },
  cameraFrame: {
    width: '100%',
    aspectRatio: 3 / 4,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#0F172A',
    borderWidth: 3,
    borderColor: COLORS.primaryLightest,
    position: 'relative',
  },
  overlay: {
    ...StyleSheet.absoluteFill,
  },
  corner: {
    position: 'absolute',
    width: 34,
    height: 34,
    borderColor: '#C084FC',
  },
  topLeft: {
    top: 26,
    left: 26,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderTopLeftRadius: 14,
  },
  topRight: {
    top: 26,
    right: 26,
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderTopRightRadius: 14,
  },
  bottomLeft: {
    bottom: 26,
    left: 26,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderBottomLeftRadius: 14,
  },
  bottomRight: {
    bottom: 26,
    right: 26,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderBottomRightRadius: 14,
  },
  torchBtn: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(15, 23, 42, 0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  centerBox: {
    flex: 1,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 10,
  },
  centerText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  permissionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.text,
    marginTop: 4,
  },
  permissionDesc: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },
  permissionBtn: {
    marginTop: 6,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 12,
  },
  permissionBtnText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '800',
  },
  resultBox: {
    flex: 1,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    gap: 12,
  },
  loadingText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: '900',
    textAlign: 'center',
  },
  detailCard: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.successBorder,
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  detailLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  detailValue: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.text,
    flex: 1,
    textAlign: 'right',
  },
  detailCode: {
    fontSize: 12,
    fontWeight: '800',
    fontFamily: 'monospace',
    color: COLORS.text,
  },
  rescanBtn: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    ...SHADOWS.sm,
  },
  rescanBtnText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '800',
  },
  hintBox: {
    flexDirection: 'row',
    gap: 10,
    backgroundColor: COLORS.primaryBackground,
    padding: 14,
    borderRadius: 14,
  },
  hintText: {
    flex: 1,
    fontSize: 12,
    color: COLORS.primaryDark,
    lineHeight: 18,
  },
});
