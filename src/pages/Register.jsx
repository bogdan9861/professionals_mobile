import { useEffect, useState } from 'react';
import {
  View,
  Text,
  Dimensions,
  StyleSheet,
  Pressable,
  Alert,
} from 'react-native';
import Input from '../components/Input';
import { SafeAreaView } from 'react-native-safe-area-context';
import MailIcon from '../assets/icons/MailIcon';
import KeyIcon from '../assets/icons/KeyIcon';
import { Link, useNavigation } from '@react-navigation/native';
import Button from '../components/Button';
import { api } from '../api/axios';
import { storeData } from '../store';
import { enums } from '../constants';
import ProfileIcon from '../assets/icons/ProfileIcon';

const Login = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({
    name: false,
    email: false,
    password: false,
  });

  const [touched, setTouched] = useState({
    name: false,
    email: false,
    password: false,
  });

  const navigaiton = useNavigation();

  const validateEmail = email => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email.toLowerCase());
  };

  useEffect(() => {
    setErrors(prev => ({ ...prev, name: name.length === 0 }));
    setErrors(prev => ({ ...prev, password: password.length < 4 }));
    setErrors(prev => ({ ...prev, email: !validateEmail(email) }));
  }, [password, email]);

  const onLogin = async () => {
    await api
      .post('/users/register', { name, email, password })
      .then(async res => {
        await storeData(enums.USER, JSON.stringify(res.data));
        await storeData(enums.TOKEN, JSON.stringify(res.data.token));

        navigaiton.navigate('/');
      })
      .catch(e => {
        Alert.alert('Не уадлось войти', 'При попытке входа произошла ошибка');
      });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.wrapper}>
        <View>
          <Text style={styles.title}>Регистрация</Text>
          <View style={{ alignItems: 'center', justifyContent: 'center' }}>
            <Text style={styles.text}>
              Что бы зарегистрироваться в приложении, введите имя, email и
              пароль
            </Text>
          </View>

          <Input
            placeholder="Имя"
            keyboardType="default"
            icon={<ProfileIcon color={'rgba(0,0,0,0.6)'} />}
            marginBottom={19}
            value={email}
            onChangeText={setEmail}
            onBlur={() => setTouched({ ...touched, email: true })}
          />

          {errors.name && touched.name ? (
            <Text style={{ fontSize: 12, marginTop: 6, color: '#E81F1F' }}>
              Это поле обязательно
            </Text>
          ) : null}

          <Input
            placeholder="E-mail"
            keyboardType="email-address"
            icon={<MailIcon color={'rgba(0,0,0,0.6)'} />}
            marginBottom={19}
            value={email}
            onChangeText={setEmail}
            onBlur={() => setTouched({ ...touched, email: true })}
          />
          {errors.email && touched.email ? (
            <Text style={{ fontSize: 12, marginTop: 6, color: '#E81F1F' }}>
              Укажите корректный E-mail
            </Text>
          ) : null}

          <Input
            placeholder="Пароль"
            icon={<KeyIcon color={'rgba(0,0,0,0.6)'} />}
            value={password}
            onChangeText={setPassword}
            onBlur={() => setTouched({ ...touched, password: true })}
          />

          {errors.password && touched.password ? (
            <Text style={{ fontSize: 12, marginTop: 6, color: '#E81F1F' }}>
              Пароль должен быть не короче 4-х символов
            </Text>
          ) : null}

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 4,
              justifyContent: 'center',
              marginTop: 27,
            }}
          >
            <Text>Уже есть аккаунт?</Text>
            <Link screen="Login">
              <Text>Войти</Text>
            </Link>
          </View>

          <Button onPress={onLogin}>Продолжить</Button>
        </View>
      </View>
      <Text
        style={{
          position: 'absolute',
          bottom: 42,
          maxWidth: 310,
          textAlign: 'center',
          color: 'rgba(0,0,0,0.4)',
        }}
      >
        Нажимая на кнопку{' '}
        <Text style={{ fontWeight: '500' }}>“Продолжить”</Text> Вы соглашаетесь
        на обработку персональных данных
      </Text>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F2F2F7',

    height: Dimensions.get('screen').height,
    alignItems: 'center',
    justifyContent: 'center',
  },

  wrapper: {
    width: Dimensions.get('screen').width - 16,
    backgroundColor: '#fff',
    paddingTop: 33,
    paddingBottom: 30,
    paddingHorizontal: 24,
    borderRadius: 19,
  },

  title: {
    fontSize: 26,
    color: '#262121',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 14,
  },

  text: {
    fontSize: 14,
    marginBottom: 28,
    color: 'rgba(0,0,0,0.6)',
    maxWidth: 303,
    textAlign: 'center',
  },
});

export default Login;
