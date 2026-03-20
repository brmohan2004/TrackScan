import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Animated,
  Modal
} from 'react-native';
import FloatingNavBar from '../components/FloatingNavBar';

const { height } = Dimensions.get('window');

const tutorialCategories = [
  'All',
  'How to Turn On Sensor Carrier',
  'How to Upload POD',
  'How to log out',
  'How to Scan'
];

export default function TutorialScreen() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showFullCaption, setShowFullCaption] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [slideAnim] = useState(new Animated.Value(height));
  const [fadeAnim] = useState(new Animated.Value(0));

  const handleMorePress = () => {
    setShowFullCaption(!showFullCaption);
  };

  const handleCommentPress = () => {
    setShowComments(true);

    // Smooth parallel animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 65,
        friction: 11,
      })
    ]).start();
  };

  const closeComments = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: height,
        useNativeDriver: true,
        tension: 65,
        friction: 11,
      })
    ]).start(() => {
      setShowComments(false);
    });
  };

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <View style={styles.container}>
        {/* Header exactly like UI design */}
        <View style={styles.header}>
          {/* Tutorial Icon and Category Pills in same row */}
          <View style={styles.headerRow}>
            {/* Left side - Tutorial Icon with circular background */}
            <View style={styles.tutorialIconContainer}>
              <Image
                source={require('../assets/icons/HomeScreen/Tutorial.png')}
                style={styles.tutorialIcon}
                resizeMode="contain"
              />
            </View>

            {/* Category Pills */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.categoryContainer}
              contentContainerStyle={styles.categoryContent}
            >
              {tutorialCategories.map((category, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.categoryPill,
                    selectedCategory === category && styles.selectedCategoryPill
                  ]}
                  onPress={() => setSelectedCategory(category)}
                >
                  <Text style={[
                    styles.categoryText,
                    selectedCategory === category && styles.selectedCategoryText
                  ]}>
                    {category}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>

        {/* Main Content Area */}
        <View style={styles.mainContent}>
          {/* Video/Content Area */}
          <View style={styles.videoArea}>
            {/* Video content placeholder */}
          </View>
        </View>

        {/* Bottom Section */}
        <View style={styles.bottomContainer}>
          {/* Profile Section without liquid glass */}
          <View style={styles.profileSection}>
            <View style={styles.profileInfo}>
              <Image
                source={require('../assets/icons/HomeScreen/Tutorial.png')}
                style={styles.profileAvatar}
                resizeMode="contain"
              />
              <Text style={styles.profileName}>Track Scan</Text>
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.actionButton}>
                <Image
                  source={require('../assets/icons/TutorialScreen/like.png')}
                  style={styles.actionIcon}
                  resizeMode="contain"
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionButton}
                onPress={handleCommentPress}
              >
                <Image
                  source={require('../assets/icons/TutorialScreen/Command.png')}
                  style={styles.actionIcon}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Description without liquid glass effect */}
          <TouchableOpacity onPress={handleMorePress} style={styles.descriptionContainer}>
            <Text style={styles.description} numberOfLines={showFullCaption ? undefined : 2}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              {showFullCaption && ' Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'}
            </Text>
            <Text style={styles.subDescription}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. {' '}
              <Text style={styles.moreLink}>
                {showFullCaption ? 'Less' : 'More'}
              </Text>
            </Text>
          </TouchableOpacity>
        </View>

        <FloatingNavBar currentScreen="tutorial" />

        {/* Comments Modal with Enhanced Animation */}
        <Modal
          visible={showComments}
          transparent={true}
          animationType="none"
          onRequestClose={closeComments}
        >
          <Animated.View
            style={[
              styles.modalOverlay,
              {
                opacity: fadeAnim
              }
            ]}
          >
            <TouchableOpacity
              style={styles.modalBackground}
              onPress={closeComments}
              activeOpacity={1}
            />
            <Animated.View
              style={[
                styles.commentsContainer,
                {
                  transform: [{ translateY: slideAnim }]
                }
              ]}
            >
              <View style={styles.commentsHeader}>
                <View style={styles.commentsDragHandle} />
                <Text style={styles.commentsTitle}>Comments</Text>
              </View>
              <ScrollView style={styles.commentsList}>
                <Text style={styles.noCommentsText}>No comments yet...</Text>
              </ScrollView>
            </Animated.View>
          </Animated.View>
        </Modal>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: '#000000',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tutorialIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#134856',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  tutorialIcon: {
    width: 32,
    height: 32,
    tintColor: '#ffffff',
  },
  categoryContainer: {
    flex: 1,
  },
  categoryContent: {
    paddingRight: 16,
  },
  categoryPill: {
    backgroundColor: '#134856',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 8,
  },
  selectedCategoryPill: {
    backgroundColor: '#ffffff',
  },
  categoryText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
  },
  selectedCategoryText: {
    color: '#000000',
  },
  mainContent: {
    flex: 1,
  },
  videoArea: {
    flex: 1,
    backgroundColor: '#000000',
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 80, // Space for FloatingNavBar
    left: 0,
    right: 0,
    paddingHorizontal: 16,
  },
  profileSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  descriptionContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  profileAvatar: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    marginRight: 12,
    backgroundColor: '#134856',
    padding: 8,
  },
  profileName: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    marginLeft: 16,
    padding: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 25,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  actionIcon: {
    width: 24,
    height: 24,
    tintColor: '#ffffff',
  },
  description: {
    color: '#ffffff',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 4,
  },
  subDescription: {
    color: '#cccccc',
    fontSize: 14,
    lineHeight: 20,
  },
  moreLink: {
    color: '#4a9eff',
    fontWeight: '500',
  },
  // Comments Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalBackground: {
    flex: 1,
  },
  commentsContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: height * 0.7,
    backgroundColor: '#2d2d2d',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 12,
  },
  commentsHeader: {
    alignItems: 'center',
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#444',
    marginHorizontal: 16,
  },
  commentsDragHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#666',
    borderRadius: 2,
    marginBottom: 12,
  },
  commentsTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  commentsList: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  noCommentsText: {
    color: '#999',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 40,
  },
});