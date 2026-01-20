<template>
	<view class="page">
		<view class="header">
			<!-- 顶部导航 -->
			<view class="nav-bar">
				<view class="nav-logo">
					<image src="/static/logo.png" />
					<view class="nav-menu">
						<text class="nav-item active" @click="uni.navigateBack()">{{ $t('crushCheck.nav.back') }}</text>
						<text class="nav-item active">CrushCheck</text>
					</view>
				</view>

				<view class="nav-menu">
					<text class="nav-item" @click="showLanguagePicker">{{ type[currentLang] }}</text>
				</view>
			</view>
			<!-- 主视觉区域 -->
			<view class="hero">
				<view class="hero-left">
					<image src="/static/CrushCheck.png" mode="scaleToFill" />
				</view>
				<view class="hero-right">
					<view class="hero-right-title">CrushCheck</view>
					<view class="t2">{{ $t('crushCheck.desc.desc1') }}</view>
					<view class="t2">{{ $t('crushCheck.desc.desc2') }}</view>
					<view class="downlist">
						<image src="/static/ios.png" mode="scaleToFill" @click="topath('ios')" />
						<image src="/static/apk.png" mode="scaleToFill" @click="topath('apk')" />
						<image src="/static/google.png" mode="scaleToFill" @click="topath('google')" />
					</view>
				</view>
			</view>
		</view>
		<view class="bottom-footer">
			<view class="bottom-footer-top">
				<view class="logo">
					<image src="/static/logo.png" />
				</view>
				<view class="bottom-desc">
					<view>{{ $t('footer.desc1') }}</view>
					<view>{{ $t('footer.desc2') }}</view>
				</view>
			</view>
			<view style="font-size:24rpx;color:#888;margin:20rpx 0 10rpx 0;">
				<text style="text-decoration:underline;" @click="goBeian">{{ $t('beian') }}辽ICP备2025067883号</text>
			</view>
		</view>

	</view>
</template>

<script>
import { setLocale, getLocale, t } from '../../i18n'

export default {
	data() {
		return {
			currentLang: getLocale() || 'zh',
			type: {
				'zh': '简体中文',
				'en': 'English',
				'es': 'Español',
				'pt': 'Português',
				'ja': '日本語',
				'ko': '한국어'
			}
		}
	},
	methods: {
		topath(type) {
			if (type === 'ios') {
				if (typeof window !== 'undefined') {
					window.location.href = 'crushcheck://pages/index/index'
				}
			} else if (type === 'apk') {
				if (typeof window !== 'undefined') {
					window.location.href = 'https://www.crashcheck.net/apk/app.apk'
				}
			} else if (type === 'google') {
				if (typeof window !== 'undefined') {
					window.location.href = 'https://open.weixin.qq.com/'
				}
			}
		},
		goSection(type) {
			console.log(111)
			if (type === 'home') {
				uni.pageScrollTo({
					scrollTop: 0,
					duration: 300
				})
			} else if (type === 'contact') {
				uni.pageScrollTo({
					selector: '.footer',
					duration: 300
				})
			} else if (type === 'product') {
				uni.pageScrollTo({
					selector: '.section',
					duration: 300
				})
			} else if (type === 'about') {
				uni.navigateTo({
					url: '/pages/product/index'
				})
				uni.navigateBack()
			}
		},
		openCrushCheck() {
			if (typeof window !== 'undefined') {
				window.location.href = 'https://crashcheck.net/h5/'
			}
		},
		goBeian() {
			if (typeof window !== 'undefined') {
				window.open('https://beian.miit.gov.cn/', '_blank')
			}
		},
		showLanguagePicker() {
			const langKeys = ['zh', 'en', 'es', 'pt', 'ja', 'ko']
			const langNames = ['简体中文', 'English', 'Español', 'Português', '日本語', '한국어']
			uni.showActionSheet({
				itemList: langNames,
				success: (res) => {
					const lang = langKeys[res.tapIndex]
					setLocale(lang)
					this.currentLang = lang
				},
				fail: () => { }
			})
		}
	}
}
</script>

<style>
.page {
	background-color: #f7f7f7;
	height: 100vh;
	font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "PingFang SC",
		"Hiragino Sans GB", "Microsoft YaHei", sans-serif;

}

.wuhu {
	display: flex;
	width: 100%;
}

.send {
	border: 1rpx solid #FF6333;
	color: #FF6333;
	height: 70rpx;
	width: 180rpx;
	border-radius: 70rpx;
	display: flex;
	align-items: center;
	justify-content: center;

}

.send text {
	margin-left: 30rpx;
}

.send image {
	width: 30rpx;
	height: 30rpx;
	margin-left: 10rpx;
	vertical-align: middle;
}

.connect-form {
	margin-top: 80rpx;
}

.connect-form image {
	width: 40rpx;
	height: 40rpx;
	margin-right: 20rpx;
}

.form-item {
	display: flex;
	margin-bottom: 40rpx;
	width: 42%;
}

.form-item input {
	width: 78%;
	border-bottom: 1rpx solid #fff;
	padding-bottom: 5rpx;
	text-indent: 10rpx;
}

.hero {
	width: 100%;
	color: #fff;
	height: 100%;
	display: flex;
	box-sizing: border-box;
	padding-left: 500rpx;
	padding-top: 300rpx;
	font-weight: 100;

}

.hero-left image {
	width: 300rpx;
	height: 300rpx;
	border-radius: 60rpx;
	margin-right: 50rpx;
}

.hero-right-title {
	font-size: 55rpx;
	font-weight: 300;
	margin-bottom: 30rpx;
	margin-top: 5rpx;
}

.hero-right .t2 {
	font-size: 24rpx;
	/* margin-top: 30rpx; */
}

.downlist {
	display: flex;
	margin-top: 120rpx;
}

.downlist image {
	width: 300rpx;
	height: 110rpx;
	margin-right: 30rpx;
}

.bottom-footer {
	padding: 100rpx 400rpx;
	background: #000;
	color: #fff;
}

.bottom-footer-top {
	display: flex;
	align-items: center;
}

.bottom-footer-top .logo image {
	width: 140rpx;
	height: 60rpx;
	margin-right: 20rpx;
}

.bottom-desc {
	font-size: 24rpx;
	color: rgb(255, 255, 255, 0.4);
	line-height: 40rpx;
}

.nav-bar {
	padding: 40rpx 260rpx;
	display: flex;
	flex-direction: row;
	align-items: center;
	justify-content: space-between;
	color: #fff;

}

.nav-logo {
	font-size: 32rpx;
	font-weight: 600;
	display: flex;
	align-items: center;

	image {
		width: 140rpx;
		height: 60rpx;
		margin-right: 15rpx;
	}
}

.nav-menu {
	flex-direction: row;
	display: flex;
	align-items: center;
}

.nav-item {
	font-size: 26rpx;
	margin-left: 40rpx;
	color: #fff;
	font-weight: 100;
}

.nav-item.active {
	color: #fff;
	font-weight: 500;
}

.lang-item {
	font-size: 28rpx;
	cursor: pointer;
}

.header {
	width: 100%;
	height: 1200rpx;
	background-image: url('/static/banner1.png');
	background-size: 100% 100%;

}



.btn {
	min-width: 220rpx;
	height: 72rpx;
	border-radius: 36rpx;
	border-width: 2rpx;
	border-style: solid;
	display: flex;
	align-items: center;
	justify-content: center;
	margin: 0 18rpx;
}

.btn-outline {
	border-color: #111;
	background-color: #ffffff;
}

.btn-primary {
	border-color: #111;
	background-color: #111;
}

.btn-primary .btn-text {
	color: #ffffff;
}

.btn-text {
	font-size: 26rpx;
	color: #111;
}

.section {
	padding: 150rpx 400rpx 150rpx;
	display: flex;
	justify-content: space-between;
	background: #1A191A;
	color: #fff;
	font-weight: 100;
}

.section-produce {
	font-size: 55rpx;
	font-weight: 400;
}

.section-left {
	margin-top: 40rpx;
}

.section-products {
	margin-left: 150rpx;
	margin-top: 60rpx;
	font-size: 24rpx;
	font-weight: 100 !important;
	line-height: 55rpx;
}

.section-right {
	display: flex;
	flex-direction: column;
	align-items: center;
	margin-right: 200rpx;
}

.section-right .CrushCheck {
	width: 260rpx;
	height: 260rpx;
	margin-bottom: 30rpx;
	border-radius: 50rpx;
}

.seletion-right-title {
	font-size: 44rpx;
	font-weight: 400;
	display: flex;
	align-items: center;
	overflow: hidden;
}

.seletion-right-title image {
	width: 50rpx;
	height: 50rpx;
	vertical-align: middle;
	margin-top: 5rpx;
}

.section-right-desc {
	display: flex;
	flex-direction: column;
	align-items: center;
	font-weight: 100;
	font-size: 22rpx;
	margin-top: 40rpx;
}

.card-list {
	display: flex;
	flex-direction: row;
	justify-content: center;
	flex-wrap: wrap;
}

.card {
	width: 60%;
	max-width: 640rpx;
	background-color: #ffffff;
	border-width: 2rpx;
	border-style: solid;
	border-color: #e0e0e0;
	padding: 40rpx 30rpx;
	box-sizing: border-box;
	margin-bottom: 30rpx;
}

.card-title {
	font-size: 30rpx;
	font-weight: 600;
	margin-bottom: 18rpx;
}

.card-desc {
	font-size: 24rpx;
	color: #555;
	line-height: 1.6;
	margin-bottom: 26rpx;
}

.card-subtitle {
	font-size: 24rpx;
	font-weight: 500;
	margin-bottom: 14rpx;
}

.card-bullets {
	margin-bottom: 26rpx;
}

.bullet {
	display: block;
	font-size: 24rpx;
	color: #555;
	line-height: 1.6;
}

.card-more {
	font-size: 24rpx;
	color: #111;
	margin-top: 10rpx;
}

.footer {
	padding: 0 400rpx 100rpx;
	background: #1A191A;
	color: #fff;
	font-weight: 100;
	font-size: 26rpx;
}

.footer-title {
	font-size: 55rpx;
	font-weight: 400;
	margin-bottom: 30rpx;
}

.footer .t1 {
	width: 68%;
	line-height: 45rpx;
}
</style>
<style>
.swiper .uni-swiper-wrapper .uni-swiper-dot-active {
	/* background-color: pink !important; */
	width: 80rpx;
	height: 15rpx;
	border-radius: 10rpx;
}
</style>
