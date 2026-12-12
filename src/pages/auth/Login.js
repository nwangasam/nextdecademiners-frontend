import React, { useState, useEffect, useRef } from 'react';

import { NdmButton } from '../../design/ui';
import { AuthLayout, AuthError, Field, TextField, PasswordField } from './AuthLayout';

const Login = (props) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const focusInput = useRef();

  const isFormValid = email.trim() !== '' && password !== '';

  useEffect(() => {
    focusInput.current.focus();
  }, []);

  return (
    <AuthLayout title='Welcome back' switchText='New here?' switchLabel='Create an account' switchTo='/auth/signup'>
      <AuthError error={props.error} onClose={props.handleError} />
      <form onSubmit={(e) => props.onLogin(e, { email, password })} noValidate>
        <Field id='email' label='Email'>
          <TextField
            id='email'
            ref={focusInput}
            name='email'
            type='email'
            autoComplete='email'
            placeholder='you@example.com'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Field>
        <Field id='password' label='Password'>
          <PasswordField
            id='password'
            name='password'
            autoComplete='current-password'
            placeholder='Enter your password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Field>
        <NdmButton type='submit' w='full' isLoading={props.loading} loadingText='Logging in' isDisabled={!isFormValid || props.loading}>
          Log in
        </NdmButton>
      </form>
    </AuthLayout>
  );
};

export default Login;
