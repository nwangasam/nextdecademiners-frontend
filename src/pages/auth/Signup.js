import React, { Component } from 'react';
import { Text } from '@chakra-ui/core';

import { colors } from '../../design/tokens';
import { NdmButton } from '../../design/ui';
import { AuthLayout, AuthError, Field, TextField, PasswordField } from './AuthLayout';
import { required, length, email } from '../../util/validators';

class Signup extends Component {
  state = {
    signupForm: {
      email: {
        value: '',
        valid: false,
        touched: false,
        validators: [required, email],
      },
      name: {
        value: '',
        valid: false,
        touched: false,
        validators: [required],
      },
      password: {
        value: '',
        valid: false,
        touched: false,
        validators: [required, length({ min: 5 })],
      },
      confirmPassword: {
        value: '',
        valid: false,
        touched: false,
        validators: [required],
      },
      referalEmail: {
        value: '',
        valid: true,
        touched: false,
        validators: [],
      },
    },
    formIsValid: false,
  };

  inputChangeHandler = (e) => {
    const input = e.target.name;
    const value = e.target.value;
    this.setState((prevState) => {
      let isValid = true;
      // if (prevState.signupForm[input].validators) {
      for (const validator of prevState.signupForm[input].validators) {
        isValid = isValid && validator(value);
      }
      // }
      const updatedForm = {
        ...prevState.signupForm,
        [input]: {
          ...prevState.signupForm[input],
          valid: isValid,
          value: value,
          touched: true,
        },
      };
      let formIsValid = true;
      for (const inputName in updatedForm) {
        formIsValid = formIsValid && updatedForm[inputName].valid;
      }
      return {
        signupForm: updatedForm,
        formIsValid,
      };
    });
  };

  render() {
    const { signupForm, formIsValid } = this.state;
    const f = signupForm;
    const matches = f.confirmPassword.value === f.password.value;
    const err = this.props.error;
    const errText = (err && (err.msg || err.message || (typeof err === 'string' ? err : ''))) || '';
    const serverAbout = (word) => errText.toLowerCase().includes(word);

    const bad = (name, message) => f[name].touched && !f[name].valid && message;

    return (
      <AuthLayout title='Create your account' switchText='Already have an account?' switchLabel='Log in' switchTo='/auth/login'>
        <AuthError error={err} onClose={this.props.handleError} />
        <form onSubmit={(e) => this.props.onSignup(e, signupForm)} noValidate>
          <Field id='name' label='Full name' error={bad('name', 'Enter your name.')}>
            <TextField id='name' name='name' autoComplete='name' placeholder='Your full name' value={f.name.value} onChange={this.inputChangeHandler} invalid={f.name.touched && !f.name.valid} />
          </Field>
          <Field id='email' label='Email' error={bad('email', 'Enter a valid email address.')}>
            <TextField id='email' name='email' type='email' autoComplete='email' placeholder='you@example.com' value={f.email.value} onChange={this.inputChangeHandler} invalid={(f.email.touched && !f.email.valid) || serverAbout('mail')} />
          </Field>
          <Field id='password' label='Password' error={bad('password', 'Use at least 5 characters.')} hint='At least 5 characters'>
            <PasswordField id='password' name='password' autoComplete='new-password' placeholder='Create a password' value={f.password.value} onChange={this.inputChangeHandler} invalid={(f.password.touched && !f.password.valid) || serverAbout('password')} />
          </Field>
          <Field id='confirmPassword' label='Confirm password' error={f.confirmPassword.touched && !matches ? 'Passwords don’t match yet.' : ''}>
            <PasswordField id='confirmPassword' name='confirmPassword' autoComplete='new-password' placeholder='Enter the same password again' value={f.confirmPassword.value} onChange={this.inputChangeHandler} invalid={f.confirmPassword.touched && !matches} />
          </Field>
          <Field id='referalEmail' label='Referral email (optional)'>
            <TextField id='referalEmail' name='referalEmail' type='email' autoComplete='off' placeholder='friend@example.com' value={f.referalEmail.value} onChange={this.inputChangeHandler} />
          </Field>
          <NdmButton type='submit' w='full' isDisabled={!formIsValid || !matches || this.props.loading} isLoading={this.props.loading} loadingText='Creating account'>
            Create account
          </NdmButton>
          <Text fontSize='13px' color={colors.ink3} mt={4}>
            By creating an account you agree to our Terms of Service and Privacy Policy.
          </Text>
        </form>
      </AuthLayout>
    );
  }
}

export default Signup;
