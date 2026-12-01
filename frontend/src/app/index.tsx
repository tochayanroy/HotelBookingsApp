import AsyncStorage from '@react-native-async-storage/async-storage'
import axios from 'axios'
import { router } from 'expo-router'
import { useEffect } from 'react'
import SplashScreen from './SplashScreen'



export default function Index() {

	useEffect(() => {
		InitilizeApp();
	}, [])

	const InitilizeApp = async () => {
		try {
			await new Promise(resolve => setTimeout(resolve, 2000));

			const token = await AsyncStorage.getItem("token")

      console.log("Token:", token);
 
			if (!token) {
				router.replace("./auth");
				return
			}

			const response = await axios.get("http://localhost:5000/user/profile", {
				headers: {
					Authorization: `Bearer ${token}`
				}
			})

			if (response.data) {
				const role = response.data.role;

				if (role === "ADMIN") {
					router.replace("./admin");
					return
				}
				if (role === "SUPER_ADMIN") {
					router.replace("./superadmin");
					return
				}
				if (role === "USER") {
					router.replace("./user");
					return
				}
			}

			await AsyncStorage.removeItem('token');
			router.replace("./auth");

		} catch (err) {
			console.log(err);
			await AsyncStorage.removeItem('token');
			router.replace("./auth");
		}
	}
	return <SplashScreen />
}