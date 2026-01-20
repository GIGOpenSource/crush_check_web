<script>
	import { setLocale } from './i18n'
export default {
	onLaunch: function () {
		console.log('App Launch')
	},
	onShow: function () {
		let savedLanguage = uni.getStorageSync('ocale');
		let systemInfo = uni.getSystemInfoSync().language
		if (!savedLanguage) {
			if (systemInfo == 'zh-CN') {
				savedLanguage = 'zh'
			} else if (systemInfo == 'en-CN') {
				savedLanguage = 'en'
			} else if (systemInfo == 'es-CN') {
				savedLanguage = 'es'
			} else if (systemInfo == 'pt-PT') {
				savedLanguage = 'pt'
			} else if (systemInfo == 'ja-CN') {
				savedLanguage = 'ja'
			} else if (systemInfo == 'ko-CN') {
				savedLanguage = 'ko'
			} else {
				savedLanguage = 'en'
			}
		}
		  setLocale(savedLanguage)
	},
	onHide: function () {
		console.log('App Hide')
	}
}
</script>

<style>
/*每个页面公共css */
</style>
