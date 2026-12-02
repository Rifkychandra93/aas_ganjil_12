import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Circle, G } from 'react-native-svg';
import { COLORS, SHADOWS } from '../constants/theme';
import { Header } from '../components/Header';
import { useAuth } from '../context/AuthContext';
import { guardService } from '../services/guard.service';
import { GuardDashboardData } from '../types';

const CATEGORY_COLORS = ['#7C3AED', '#9333EA', '#C084FC', '#A855F7', '#DDD6FE'];

export const GuardDashboardScreen = ({ navigation }: any) => {
  const { user, logout } = useAuth();
  const [data, setData] = useState<GuardDashboardData>({
    stats: {
      totalTicketsScanned: 0,
      totalOrdersScanned: 0,
      todayScanned: 0,
      totalEventsScanned: 0,
      totalTicketTypes: 0,
    },
    ticketTypeStats: [],
    eventStats: [],
    recentScans: [],
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchDashboard = useCallback(async () => {
    try {
      const result = await guardService.getDashboard();
      setData(result);
    } catch (error) {
      console.warn('Gagal mengambil data dashboard penjaga:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchDashboard();
    }, [fetchDashboard])
  );

  const onRefresh = () => {
    setRefreshing(true);
    fetchDashboard();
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

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return '-';
    return d.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const formatDateTime = (dateStr: string) => {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return '-';
    return d.toLocaleString('id-ID', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const donutRadius = 52;
  const donutCircumference = 2 * Math.PI * donutRadius;
  let accumulatedRatio = 0;

  return (
    <View style={styles.container}>
      <Header
        rightAction={
          <View style={styles.headerActions}>
            <View style={styles.guardBadge}>
              <Text style={styles.guardBadgeText}>{user?.name || 'PENJAGA'}</Text>
            </View>
            <TouchableOpacity onPress={handleLogout} style={styles.logoutIconBtn}>
              <Ionicons name="log-out-outline" size={18} color={COLORS.danger} />
            </TouchableOpacity>
          </View>
        }
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[COLORS.primary]}
            tintColor={COLORS.primary}
          />
        }
      >
        <View style={styles.topHeader}>
          <View style={styles.topHeaderText}>
            <Text style={styles.pageTitle}>Dashboard Penjaga</Text>
            <Text style={styles.pageSubtitle}>
              Statistik validasi tiket berdasarkan jenis tiket dan event yang telah Anda scan
            </Text>
          </View>

          <TouchableOpacity
            onPress={() => navigation.navigate('Scanner')}
            style={styles.scanCtaBtn}
          >
            <Ionicons name="qr-code-outline" size={18} color={COLORS.white} />
            <Text style={styles.scanCtaText}>Mulai Scan Barcode</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <View style={styles.statTopRow}>
              <Text style={styles.statLabel}>TOTAL TIKET DI-SCAN</Text>
              <View style={styles.statIconBox}>
                <Ionicons name="ticket-outline" size={18} color={COLORS.primary} />
              </View>
            </View>
            <Text style={styles.statValue}>
              {loading ? '...' : data.stats.totalTicketsScanned.toLocaleString('id-ID')}
            </Text>
            <Text style={styles.statHintSuccess}>
              {data.stats.totalOrdersScanned} transaksi tiket tervalidasi
            </Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statTopRow}>
              <Text style={styles.statLabel}>SCAN HARI INI</Text>
              <View style={[styles.statIconBox, { backgroundColor: COLORS.successLight }]}>
                <Ionicons name="checkmark-circle-outline" size={18} color={COLORS.success} />
              </View>
            </View>
            <Text style={styles.statValue}>
              {loading ? '...' : data.stats.todayScanned.toLocaleString('id-ID')}
            </Text>
            <Text style={styles.statHintMuted}>Tiket berhasil divalidasi hari ini</Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statTopRow}>
              <Text style={styles.statLabel}>CAKUPAN SCAN</Text>
              <View style={styles.statIconBox}>
                <Ionicons name="calendar-outline" size={18} color={COLORS.primary} />
              </View>
            </View>
            <Text style={styles.statValue}>
              {loading ? '...' : `${data.stats.totalEventsScanned} Event`}
            </Text>
            <Text style={styles.statHintMuted}>
              Mencakup {data.stats.totalTicketTypes} jenis kategori tiket
            </Text>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Jenis Tiket Di-scan</Text>
          <Text style={styles.sectionSubtitle}>Distribusi kategori tiket yang sudah masuk</Text>

          {loading ? (
            <View style={styles.loadingState}>
              <ActivityIndicator color={COLORS.primary} />
              <Text style={styles.loadingText}>Memuat statistik jenis tiket...</Text>
            </View>
          ) : data.ticketTypeStats.length === 0 ? (
            <View style={styles.emptyState}>
              <View style={styles.emptyIconCircle}>
                <Ionicons name="ticket-outline" size={24} color={COLORS.primary} />
              </View>
              <Text style={styles.emptyTitle}>Belum ada tiket di-scan</Text>
              <Text style={styles.emptyDesc}>Mulai scan barcode untuk melihat jenis tiket</Text>
            </View>
          ) : (
            <View style={styles.donutSection}>
              <View style={styles.donutWrapper}>
                <Svg width={140} height={140} viewBox="0 0 140 140">
                  <G origin="70, 70" rotation={-90}>
                    <Circle
                      cx={70}
                      cy={70}
                      r={donutRadius}
                      fill="none"
                      stroke="#F1F5F9"
                      strokeWidth={16}
                    />
                    {data.ticketTypeStats.map((cat, idx) => {
                      const color = CATEGORY_COLORS[idx % CATEGORY_COLORS.length];
                      const ratio =
                        data.stats.totalTicketsScanned > 0
                          ? cat.count / data.stats.totalTicketsScanned
                          : 0;
                      const dashArray = `${ratio * donutCircumference} ${donutCircumference}`;
                      const dashOffset = -(accumulatedRatio * donutCircumference);
                      accumulatedRatio += ratio;

                      return (
                        <Circle
                          key={cat.name}
                          cx={70}
                          cy={70}
                          r={donutRadius}
                          fill="none"
                          stroke={color}
                          strokeWidth={16}
                          strokeDasharray={dashArray}
                          strokeDashoffset={dashOffset}
                          strokeLinecap="round"
                        />
                      );
                    })}
                  </G>
                </Svg>
                <View style={styles.donutCenter}>
                  <Text style={styles.donutTotal}>{data.stats.totalTicketsScanned}</Text>
                  <Text style={styles.donutUnit}>TIKET</Text>
                </View>
              </View>

              <View style={styles.typeList}>
                {data.ticketTypeStats.map((cat, idx) => {
                  const color = CATEGORY_COLORS[idx % CATEGORY_COLORS.length];
                  return (
                    <View key={cat.name} style={styles.typeRow}>
                      <View style={styles.typeRowHeader}>
                        <View style={styles.typeLabelGroup}>
                          <View style={[styles.typeDot, { backgroundColor: color }]} />
                          <Text style={styles.typeName} numberOfLines={1}>
                            {cat.name}
                          </Text>
                        </View>
                        <Text style={styles.typeCount}>
                          {cat.count} tiket ({cat.percentage}%)
                        </Text>
                      </View>
                      <View style={styles.progressTrack}>
                        <View
                          style={[
                            styles.progressFill,
                            { width: `${cat.percentage}%`, backgroundColor: color },
                          ]}
                        />
                      </View>
                    </View>
                  );
                })}
              </View>
            </View>
          )}
        </View>

        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.sectionTitle}>Statistik Tiket per Event</Text>
              <Text style={styles.sectionSubtitle}>
                Daftar event dan rincian jenis tiket yang sudah Anda scan
              </Text>
            </View>
            <View style={styles.countPill}>
              <Text style={styles.countPillText}>{data.eventStats.length} Event</Text>
            </View>
          </View>

          {loading ? (
            <View style={styles.loadingState}>
              <ActivityIndicator color={COLORS.primary} />
              <Text style={styles.loadingText}>Memuat data event...</Text>
            </View>
          ) : data.eventStats.length === 0 ? (
            <View style={styles.dashedEmpty}>
              <Text style={styles.emptyTitle}>Belum ada event tercatat</Text>
              <Text style={styles.emptyDesc}>
                Tiket yang valid saat scan akan otomatis dikelompokkan per event
              </Text>
            </View>
          ) : (
            <View style={styles.eventList}>
              {data.eventStats.map((ev) => (
                <View key={ev.eventId} style={styles.eventItem}>
                  <View style={styles.eventItemTop}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.eventTitle}>{ev.title}</Text>
                      <Text style={styles.eventMeta}>
                        {ev.location} • {formatDate(ev.eventDate)}
                      </Text>
                    </View>
                    <View style={styles.eventCountBadge}>
                      <Text style={styles.eventCountNumber}>{ev.totalScanned}</Text>
                      <Text style={styles.eventCountLabel}>Tiket</Text>
                    </View>
                  </View>

                  <View style={styles.eventTypesRow}>
                    {ev.ticketTypes.map((tt) => (
                      <View key={tt.name} style={styles.eventTypeChip}>
                        <View style={styles.eventTypeDot} />
                        <Text style={styles.eventTypeText}>
                          {tt.name}: <Text style={styles.eventTypeBold}>{tt.count}</Text>
                        </Text>
                      </View>
                    ))}
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Riwayat Scan Terbaru</Text>
          <Text style={styles.sectionSubtitle}>15 tiket terakhir yang berhasil Anda validasi</Text>

          {loading ? (
            <View style={styles.loadingState}>
              <ActivityIndicator color={COLORS.primary} />
              <Text style={styles.loadingText}>Memuat riwayat scan...</Text>
            </View>
          ) : data.recentScans.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyDesc}>Belum ada riwayat scan tiket.</Text>
            </View>
          ) : (
            <View style={styles.recentList}>
              {data.recentScans.map((scan) => (
                <View key={scan.ticketCode} style={styles.recentItem}>
                  <View style={styles.recentTop}>
                    <Text style={styles.recentCode}>{scan.ticketCode}</Text>
                    <View style={styles.recentCatBadge}>
                      <Text style={styles.recentCatText}>{scan.categoryName}</Text>
                    </View>
                  </View>
                  <Text style={styles.recentCustomer}>{scan.customerName}</Text>
                  <Text style={styles.recentEvent}>{scan.eventTitle}</Text>
                  <View style={styles.recentBottom}>
                    <Text style={styles.recentQty}>{scan.quantity} Tiket</Text>
                    <Text style={styles.recentTime}>{formatDateTime(scan.scannedAt)}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}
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
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  guardBadge: {
    backgroundColor: COLORS.primaryBackground,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 9999,
  },
  guardBadgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.primaryDark,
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
    gap: 16,
    paddingBottom: 34,
  },
  topHeader: {
    gap: 12,
  },
  topHeaderText: {
    gap: 4,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.text,
  },
  pageSubtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  scanCtaBtn: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 14,
    alignSelf: 'flex-start',
    ...SHADOWS.md,
  },
  scanCtaText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '800',
  },
  statsGrid: {
    gap: 12,
  },
  statCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.sm,
  },
  statTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.textMuted,
    letterSpacing: 0.6,
  },
  statIconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: COLORS.primaryBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    fontSize: 26,
    fontWeight: '900',
    color: COLORS.text,
    marginTop: 6,
  },
  statHintSuccess: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.success,
    marginTop: 4,
  },
  statHintMuted: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 4,
  },
  sectionCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.sm,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.text,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
    marginBottom: 14,
  },
  countPill: {
    backgroundColor: COLORS.primaryBackground,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  countPillText: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.primary,
  },
  loadingState: {
    paddingVertical: 28,
    alignItems: 'center',
    gap: 8,
  },
  loadingText: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  emptyState: {
    paddingVertical: 24,
    alignItems: 'center',
  },
  emptyIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: COLORS.primaryBackground,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  emptyTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  emptyDesc: {
    fontSize: 12,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: 4,
  },
  dashedEmpty: {
    paddingVertical: 24,
    paddingHorizontal: 16,
    alignItems: 'center',
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: COLORS.border,
    borderRadius: 14,
  },
  donutSection: {
    gap: 16,
  },
  donutWrapper: {
    width: 140,
    height: 140,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  donutCenter: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  donutTotal: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.text,
  },
  donutUnit: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.textMuted,
    letterSpacing: 0.6,
  },
  typeList: {
    gap: 12,
  },
  typeRow: {
    gap: 6,
  },
  typeRowHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  typeLabelGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  typeDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  typeName: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.text,
    flex: 1,
  },
  typeCount: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  progressTrack: {
    height: 8,
    backgroundColor: COLORS.borderLight,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  eventList: {
    gap: 12,
  },
  eventItem: {
    backgroundColor: COLORS.background,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 10,
  },
  eventItemTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  eventTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.text,
  },
  eventMeta: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  eventCountBadge: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.primaryLightest,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  eventCountNumber: {
    fontSize: 14,
    fontWeight: '900',
    color: COLORS.primary,
  },
  eventCountLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  eventTypesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  eventTypeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  eventTypeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
  },
  eventTypeText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  eventTypeBold: {
    fontWeight: '800',
    color: COLORS.primary,
  },
  recentList: {
    gap: 10,
  },
  recentItem: {
    backgroundColor: COLORS.background,
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 4,
  },
  recentTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  recentCode: {
    fontSize: 12,
    fontWeight: '800',
    fontFamily: 'monospace',
    color: COLORS.text,
  },
  recentCatBadge: {
    backgroundColor: COLORS.primaryLightest,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 9999,
  },
  recentCatText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },
  recentCustomer: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 2,
  },
  recentEvent: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  recentBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  recentQty: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.text,
  },
  recentTime: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
});
