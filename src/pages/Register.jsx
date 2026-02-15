import { useEffect, useState } from 'react';
import {
  View,
  Text,
  Dimensions,
  StyleSheet,
  Pressable,
  Alert,
  KeyboardAvoidingView,
  Platform,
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
import Select from '../components/Select';
import CheckBox from '../components/CheckBox';

const roles = [
  {
    value: 'CUSTOMER',
    label: 'Покупатель',
  },
  {
    value: 'SELLER',
    label: 'Продавец',
  },
];

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState(null);
  const [errors, setErrors] = useState({
    name: false,
    email: false,
    password: false,
  });

  const [loading, setLoading] = useState(false);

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
  }, [name, password, email]);

  const onRegister = async () => {
    setLoading(true);

    await api
      .post('/users/register', { name, email, password })
      .then(async res => {
        await storeData(enums.USER, JSON.stringify(res.data));
        await storeData(enums.TOKEN, JSON.stringify(res.data.token));

        navigaiton.navigate('/');
      })
      .catch(e => {
        console.log(e);

        Alert.alert('Не уадлось войти', 'При попытке входа произошла ошибка');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.wrapper}
        behavior={Platform.OS === 'android' ? 'height' : 'padding'}
      >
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
            value={name}
            onChangeText={setName}
            onBlur={() => setTouched({ ...touched, name: true })}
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

          <Select
            value={role}
            setValue={setRole}
            placeholder={'Выберите роль...'}
            items={roles}
          />

          <View style={{ flexDirection: 'row', gap: 10, marginTop: 20 }}>
            <CheckBox />
            <Text style={{ color: 'rgba(0,0,0,0.6)', fontWeight: 400 }}>
              Я соглашаюсь с условиями политики конфиденциальности
            </Text>
          </View>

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

          <Button onPress={onRegister}>Продолжить</Button>
        </View>
      </KeyboardAvoidingView>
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
    height: 628,
    backgroundColor: '#fff',

    paddingTop: 33,
    paddingBottom: 26,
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

export default Register;
