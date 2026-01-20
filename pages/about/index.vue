<template>
	<view class="page about-page">
		<!-- 顶部导航 -->
		<view class="nav-bar">
			<text class="nav-logo">{{ $t('company') }}</text>
			<view class="nav-menu">
				<text class="nav-item" @click="goHome">{{ $t('home') }}</text>
				<text class="nav-item" @click="goHomeProduct">{{ $t('product') }}</text>
				<text class="nav-item active">{{ $t('about') }}</text>
				<text class="nav-item" @click="goHomeContact">{{ $t('contact') }}</text>
				<text class="nav-item lang-item" @click="showLanguagePicker">🌐</text>
			</view>
		</view>

		<!-- 关于标题 -->
		<view class="hero">
				<view class="hero-title">{{ $t('aboutTitle') }}</view>
			<view class="hero-subtitle">
				{{ $t('aboutHeroSubtitle') }}
			</view>
				<view class="hero-subtitle">
				{{ $t('heroSubtitle2') }}
			</view>
		</view>

		<!-- 公司简介 -->
		<view class="section">
			<view class="section-inner">
				<view class="section-title">{{ $t('companyIntro') }}</view>

				<view class="intro-row">
					<view class="intro-text">
						<view class="block-title">{{ $t('ourMission') }}</view>
						<view class="block-desc">
							{{ $t('missionDesc1') }}
						</view>
						<view class="block-desc">
							{{ $t('missionDesc2') }}
						</view>
						<view class="block-desc">
							{{ $t('missionDesc3') }}
						</view>
					</view>
					<view class="intro-placeholder">
						<view class="placeholder-box"> <image src="/static/banner.jpg" mode=""></image> </view>
					</view>
				</view>
			</view>
		</view>

		<!-- 价值观 -->
		<view class="section">
			<view class="section-inner">
				<view class="section-title">{{ $t('ourValues') }}</view>

				<view class="values-row">
					<view class="value-card">
						<view class="value-title">{{ $t('valueInnovation') }}</view>
						<view class="value-desc">
							{{ $t('valueInnovationDesc') }}
						</view>
					</view>

					<view class="value-card">
						<view class="value-title">{{ $t('valueUser') }}</view>
						<view class="value-desc">
							{{ $t('valueUserDesc') }}
						</view>
					</view>

					<view class="value-card">
						<view class="value-title">{{ $t('valueSecurity') }}</view>
						<view class="value-desc">
							{{ $t('valueSecurityDesc') }}
						</view>
					</view>
				</view>
			</view>
		</view>

		<!-- 底部信息 -->
		<view class="footer">
			<view class="footer-col">
				<text class="footer-title">{{ $t('company') }}</text>
				<text class="footer-text">
					{{ $t('footerDescAbout') }}
				</text>
			</view>

			<view class="footer-col">
				<text class="footer-title">{{ $t('footerQuickLinks') }}</text>
				<text class="footer-text" @click="goHome">{{ $t('home') }}</text>
				<text class="footer-text" @click="goHomeProduct">{{ $t('product') }}</text>
				<text class="footer-text">{{ $t('footerAboutUs') }}</text>
				<text class="footer-text" @click="goHomeContact">{{ $t('footerContact') }}</text>
			</view>

			<view class="footer-col">
				<text class="footer-title">{{ $t('footerContact') }}</text>
				<text class="footer-text">{{ $t('footerEmailNew') }}</text>
				<text class="footer-text">{{ $t('footerWorkTimeNew') }}</text>
				<text class="footer-text">{{ $t('footerResponseTimeNew') }}</text>
				<text class="footer-text">{{ $t('footerAddressNew') }}</text>
			</view>
		</view>
	</view>
</template>

<script>
	import { setLocale, getLocale, t } from '../../i18n'
	
	export default {
		data() {
			return {
				currentLang: getLocale() || 'zh'
			}
		},
		methods: {
			goHome() {
				uni.switchTab
				uni.redirectTo({
					url: '/pages/index/index'
				})
			},
			goHomeProduct() {
				uni.redirectTo({
					url: '/pages/index/index'
				})
				// 回到首页后，可在首页监听页面并滚动到产品区域
			},
			goHomeContact() {
				uni.pageScrollTo({
					selector: '.footer',
					duration: 300
				})
			},
			showLanguagePicker() {
				const langKeys = ['zh', 'en', 'es', 'pt', 'ja', 'ko']
				const langNames = [t('switchLang'), 'English', 'Español', 'Português', '日本語', '한국어']
				uni.showActionSheet({
					itemList: langNames,
					success: (res) => {
						const lang = langKeys[res.tapIndex]
						setLocale(lang)
						this.currentLang = lang
						uni.showToast({
							title: t('langChanged', { lang: langNames[res.tapIndex] }),
							icon: 'none',
							duration: 2000
						})
					},
					fail: () => {}
				})
			}
		}
	}
</script>

<style>
	.about-page {
		background-color: #f7f7f7;
		min-height: 100vh;
		font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "PingFang SC",
			"Hiragino Sans GB", "Microsoft YaHei", sans-serif;
		color: #111;
	}

	.nav-bar {
		padding: 40rpx 60rpx;
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
		border-bottom: 2rpx solid #e5e5e5;
		background-color: #ffffff;
	}

	.nav-logo {
		font-size: 32rpx;
		font-weight: 600;
	}

	.nav-menu {
		flex-direction: row;
		display: flex;
		align-items: center;
	}

	.nav-item {
		font-size: 26rpx;
		margin-left: 40rpx;
		color: #555;
	}

	.nav-item.active {
		color: #111;
		font-weight: 500;
	}

	.lang-item {
		font-size: 28rpx;
		cursor: pointer;
	}

	.hero {
		padding: 100rpx 60rpx 60rpx;
		text-align: center;
	}

	.hero-title {
		font-size: 40rpx;
		font-weight: 600;
		margin-bottom: 20rpx;
	}

	.hero-subtitle {
		font-size: 26rpx;
		color: #666;
		line-height: 1.6;
		max-width: 1200rpx;
		margin: 0 auto;
	}

	.section {
		padding: 20rpx 40rpx 60rpx;
	}

	.section-inner {
		max-width: 1800rpx;
		margin: 0 auto;
	}

	.section-title {
		font-size: 30rpx;
		font-weight: 600;
		margin-bottom: 30rpx;
	}

	.intro-row {
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		flex-wrap: wrap;
	}

	.intro-text {
		width: 50%;
	}

	.block-title {
		font-size: 26rpx;
		font-weight: 600;
		margin-bottom: 20rpx;
	}

	.block-desc {
		font-size: 24rpx;
		color: #555;
		line-height: 1.8;
		margin-bottom: 16rpx;
	}

	.intro-placeholder {
		width: 38%;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.placeholder-box {
		width: 100%;
		height: 420rpx;
		border-width: 2rpx;
		border-style: solid;
		border-color: #d0d0d0;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 22rpx;
		color: #999;
		image{
			width: 100%;
			height: 100%;
		}
	}

	.values-row {
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		flex-wrap: wrap;
	}

	.value-card {
		width: 30%;
		background-color: #ffffff;
		border-width: 2rpx;
		border-style: solid;
		border-color: #e0e0e0;
		padding: 40rpx 30rpx;
		box-sizing: border-box;
		margin-bottom: 30rpx;
	}

‪	.value-title {
		font-size: 26rpx;
		font-weight: 600;
		margin-bottom: 18rpx;
	}

	.value-desc {
		font-size: 24rpx;
		color: #555;
		line-height: 1.8;
	}

	.footer {
		margin-top: 40rpx;
		padding: 40rpx 40rpx 20rpx;
		border-top: 2rpx solid #e5e5e5;
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		flex-wrap: wrap;
		background-color: #ffffff;
	}

	.footer-col {
		width: 32%;
		margin-bottom: 20rpx;
	}

	.footer-title {
		font-size: 26rpx;
		font-weight: 600;
		margin-bottom: 16rpx;
	}

	.footer-text {
		font-size: 22rpx;
		color: #555;
		line-height: 1.8;
		display: block;
	}

	/* 小屏适配 */
	@media screen and (max-width: 750px) {
		.intro-text,
		.intro-placeholder,
		.value-card,
		.footer-col {
			width: 100%;
		}

		.hero {
			padding-left: 40rpx;
			padding-right: 40rpx;
		}
	}
</style>
