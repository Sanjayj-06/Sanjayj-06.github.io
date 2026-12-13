import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Menu, X } from 'lucide-react';
import { css, scrollToSection } from '../utils/rnCss';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'research', label: 'Research' },
  { id: 'projects', label: 'Projects' },
  { id: 'professional-engagement', label: 'Professional Engagement' },
  { id: 'education', label: 'Education' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'talks', label: 'Talks' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ home, activeSection, isScrolled }) {
  const { width } = useWindowDimensions();
  const isCompact = width < 1040;
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavigate = (id) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <View style={[styles.navbar, css('pf-navbar', isScrolled && 'pf-navbar-scrolled')]}>
      <View style={styles.inner}>
        <Pressable onPress={() => handleNavigate('home')} style={styles.brand}>
          <Text style={styles.brandName}>{home.name}</Text>
        </Pressable>

        {!isCompact ? (
          <View style={styles.linksRow}>
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <Pressable
                  key={item.id}
                  onPress={() => handleNavigate(item.id)}
                  style={[styles.navItem, css('pf-nav-link', active && 'pf-nav-link-active')]}
                >
                  <Text style={[styles.navText, active && styles.navTextActive]}>
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ) : null}

        {isCompact ? (
          <Pressable
            accessibilityLabel="Toggle navigation menu"
            onPress={() => setMenuOpen((prev) => !prev)}
            style={styles.menuBtn}
          >
            {menuOpen ? <X size={20} color="#0B2D6B" /> : <Menu size={20} color="#0B2D6B" />}
          </Pressable>
        ) : null}
      </View>

      {isCompact && menuOpen ? (
        <View style={styles.mobileDrawer}>
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <Pressable
                key={item.id}
                onPress={() => handleNavigate(item.id)}
                style={[styles.mobileLink, active && styles.mobileLinkActive]}
              >
                <Text style={[styles.mobileLinkText, active && styles.mobileLinkTextActive]}>
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    width: '100%',
  },
  inner: {
    maxWidth: 1180,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 24,
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0B2D6B',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
  },
  linksRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  navItem: {
    paddingVertical: 7,
    paddingHorizontal: 11,
  },
  navText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#334155',
  },
  navTextActive: {
    color: '#1D4ED8',
    fontWeight: '700',
  },
  menuBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mobileDrawer: {
    paddingHorizontal: 24,
    paddingBottom: 18,
    paddingTop: 8,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#DBEAFE',
    gap: 4,
  },
  mobileLink: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  mobileLinkActive: {
    backgroundColor: '#EFF6FF',
  },
  mobileLinkText: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#334155',
  },
  mobileLinkTextActive: {
    color: '#1D4ED8',
    fontWeight: '700',
  },
});
