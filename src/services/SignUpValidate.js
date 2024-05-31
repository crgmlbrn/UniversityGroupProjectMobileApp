/**
 * File: SignUpValidate.js
 * Description: This is the SignUpValidate.js File, Purpose is to validate sign up details before passing them to the database. 
 * Author: Maulish
 */

// funcitonlaity to validate fields of the sign up form using switch cases and return list of validation errors
const validateSignUp = (errors, setErrors, field, value) => {
    const newErrors = {...errors};

    switch (field) {
      case 'email':
        if (!value.trim()) {
          newErrors.email = 'Email is required';
        } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
          newErrors.email = 'Invalid email address';
        } else {
          delete newErrors.email;
        }
        break;
      case 'password':
        if (!value.trim()) {
          newErrors.password = 'Password is required';
        } else if (value.length < 6) {
          newErrors.password = 'Password must be at least 6 characters';
        } else if (!/[A-Z]/.test(value)) {
          newErrors.password =
            'Password must contain at least one uppercase letter';
        } else if (!/[a-z]/.test(value)) {
          newErrors.password =
            'Password must contain at least one lowercase letter';
        } else if (!/[0-9]/.test(value)) {
          newErrors.password = 'Password must contain at least one number';
        } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(value)) {
          newErrors.password =
            'Password must contain at least one special character';
        } else {
          delete newErrors.password;
        }
        break;
      default:
        break;
    }

    setErrors(newErrors);
    return newErrors;
  };

  export default validateSignUp;