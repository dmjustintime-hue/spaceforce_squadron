/**
 * Validation Utilities
 * Consolidates form validation and data validation patterns.
 * Provides reusable validators and validation chains.
 */

/**
 * Validator class for building validation chains
 */
export class Validator {
    constructor(value) {
        this.value = value;
        this.errors = [];
    }
    
    /**
     * Add custom validation rule
     */
    custom(rule, message) {
        if (!rule(this.value)) {
            this.errors.push(message);
        }
        return this;
    }
    
    /**
     * Check if value is required (non-empty)
     */
    required(message = 'This field is required') {
        if (!this.value || (typeof this.value === 'string' && !this.value.trim())) {
            this.errors.push(message);
        }
        return this;
    }
    
    /**
     * Check minimum length
     */
    minLength(length, message = `Minimum length is ${length}`) {
        if (this.value && this.value.length < length) {
            this.errors.push(message);
        }
        return this;
    }
    
    /**
     * Check maximum length
     */
    maxLength(length, message = `Maximum length is ${length}`) {
        if (this.value && this.value.length > length) {
            this.errors.push(message);
        }
        return this;
    }
    
    /**
     * Check pattern match
     */
    pattern(regex, message = 'Format is invalid') {
        if (this.value && !regex.test(this.value)) {
            this.errors.push(message);
        }
        return this;
    }
    
    /**
     * Check if email is valid
     */
    email(message = 'Email format is invalid') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return this.pattern(emailRegex, message);
    }
    
    /**
     * Check if URL is valid
     */
    url(message = 'URL format is invalid') {
        try {
            new URL(this.value);
        } catch (e) {
            this.errors.push(message);
        }
        return this;
    }
    
    /**
     * Check if value is a number
     */
    isNumber(message = 'Must be a number') {
        if (this.value !== null && this.value !== '' && isNaN(this.value)) {
            this.errors.push(message);
        }
        return this;
    }
    
    /**
     * Check minimum numeric value
     */
    min(minValue, message = `Minimum value is ${minValue}`) {
        if (this.value !== null && this.value !== '' && Number(this.value) < minValue) {
            this.errors.push(message);
        }
        return this;
    }
    
    /**
     * Check maximum numeric value
     */
    max(maxValue, message = `Maximum value is ${maxValue}`) {
        if (this.value !== null && this.value !== '' && Number(this.value) > maxValue) {
            this.errors.push(message);
        }
        return this;
    }
    
    /**
     * Check if value is an integer
     */
    integer(message = 'Must be an integer') {
        if (this.value !== null && this.value !== '' && !Number.isInteger(Number(this.value))) {
            this.errors.push(message);
        }
        return this;
    }
    
    /**
     * Check if array has minimum length
     */
    minItems(length, message = `Minimum items is ${length}`) {
        if (Array.isArray(this.value) && this.value.length < length) {
            this.errors.push(message);
        }
        return this;
    }
    
    /**
     * Check if array has maximum length
     */
    maxItems(length, message = `Maximum items is ${length}`) {
        if (Array.isArray(this.value) && this.value.length > length) {
            this.errors.push(message);
        }
        return this;
    }
    
    /**
     * Check if value is in allowed set
     */
    oneOf(allowedValues, message = 'Invalid selection') {
        if (!allowedValues.includes(this.value)) {
            this.errors.push(message);
        }
        return this;
    }
    
    /**
     * Get validation result
     */
    validate() {
        return {
            isValid: this.errors.length === 0,
            errors: this.errors
        };
    }
}

/**
 * Predefined validators
 */
export const Validators = {
    /**
     * Validate email address
     */
    email: (value) => {
        const validator = new Validator(value);
        validator.required('Email is required').email();
        return validator.validate();
    },
    
    /**
     * Validate password strength
     */
    password: (value, minLength = 8) => {
        const validator = new Validator(value);
        validator.required('Password is required');
        validator.minLength(minLength, `Password must be at least ${minLength} characters`);
        
        const hasUpperCase = /[A-Z]/.test(value);
        const hasLowerCase = /[a-z]/.test(value);
        const hasNumbers = /\d/.test(value);
        const hasSpecial = /[!@#$%^&*]/.test(value);
        
        if (!hasUpperCase) {
            validator.errors.push('Password must contain uppercase letter');
        }
        if (!hasLowerCase) {
            validator.errors.push('Password must contain lowercase letter');
        }
        if (!hasNumbers) {
            validator.errors.push('Password must contain number');
        }
        if (!hasSpecial) {
            validator.errors.push('Password must contain special character (!@#$%^&*)');
        }
        
        return validator.validate();
    },
    
    /**
     * Validate username
     */
    username: (value) => {
        const validator = new Validator(value);
        validator.required('Username is required');
        validator.minLength(3, 'Username must be at least 3 characters');
        validator.maxLength(20, 'Username must not exceed 20 characters');
        validator.pattern(/^[a-zA-Z0-9_-]+$/, 'Username can only contain letters, numbers, underscores, and hyphens');
        return validator.validate();
    },
    
    /**
     * Validate URL
     */
    url: (value) => {
        const validator = new Validator(value);
        if (value) {
            validator.url();
        }
        return validator.validate();
    },
    
    /**
     * Validate phone number
     */
    phone: (value) => {
        const validator = new Validator(value);
        validator.pattern(/^[\d\s\-\+\(\)]+$/, 'Invalid phone number format');
        return validator.validate();
    }
};

/**
 * Forms validator for validating entire form objects
 */
export class FormValidator {
    constructor(schema = {}) {
        this.schema = schema;
        this.errors = {};
    }
    
    /**
     * Validate entire form
     */
    validate(formData) {
        this.errors = {};
        
        for (const fieldName in this.schema) {
            const fieldRule = this.schema[fieldName];
            const value = formData[fieldName];
            
            const validator = new Validator(value);
            
            // Apply rules
            if (fieldRule.required) {
                validator.required(fieldRule.required === true ? undefined : fieldRule.required);
            }
            
            if (fieldRule.minLength) {
                const msg = typeof fieldRule.minLength === 'string' ? fieldRule.minLength : undefined;
                validator.minLength(parseInt(fieldRule.minLength), msg);
            }
            
            if (fieldRule.maxLength) {
                const msg = typeof fieldRule.maxLength === 'string' ? fieldRule.maxLength : undefined;
                validator.maxLength(parseInt(fieldRule.maxLength), msg);
            }
            
            if (fieldRule.pattern) {
                const msg = fieldRule.patternMessage || 'Format is invalid';
                validator.pattern(fieldRule.pattern, msg);
            }
            
            if (fieldRule.custom) {
                const msg = fieldRule.customMessage || 'Invalid value';
                validator.custom(fieldRule.custom, msg);
            }
            
            if (fieldRule.type === 'email') {
                validator.email(fieldRule.emailMessage);
            }
            
            if (fieldRule.type === 'url') {
                validator.url(fieldRule.urlMessage);
            }
            
            if (fieldRule.type === 'number') {
                validator.isNumber(fieldRule.numberMessage);
                
                if (fieldRule.min !== undefined) {
                    validator.min(fieldRule.min, fieldRule.minMessage);
                }
                
                if (fieldRule.max !== undefined) {
                    validator.max(fieldRule.max, fieldRule.maxMessage);
                }
            }
            
            const result = validator.validate();
            if (!result.isValid) {
                this.errors[fieldName] = result.errors;
            }
        }
        
        return {
            isValid: Object.keys(this.errors).length === 0,
            errors: this.errors
        };
    }
    
    /**
     * Get error for field
     */
    getError(fieldName) {
        return this.errors[fieldName] || [];
    }
    
    /**
     * Check if field has errors
     */
    hasError(fieldName) {
        return this.errors[fieldName] && this.errors[fieldName].length > 0;
    }
    
    /**
     * Get all errors
     */
    getAllErrors() {
        return this.errors;
    }
    
    /**
     * Clear errors
     */
    clear() {
        this.errors = {};
    }
}

/**
 * Data validators for common data types
 */
export const DataValidators = {
    /**
     * Validate game rank data
     */
    rank: (rank) => {
        const validator = new Validator(rank);
        if (rank) {
            validator.required('Rank is required');
            validator.pattern(/^[A-Z][a-z]+$/, 'Rank format is invalid');
        }
        return validator.validate();
    },
    
    /**
     * Validate faction data
     */
    faction: (faction) => {
        const validator = new Validator(faction);
        validator.required('Faction is required');
        validator.pattern(/^[A-Za-z\s]+$/, 'Faction name can only contain letters and spaces');
        validator.minLength(2, 'Faction name must be at least 2 characters');
        validator.maxLength(50, 'Faction name must not exceed 50 characters');
        return validator.validate();
    },
    
    /**
     * Validate numeric range
     */
    numericRange: (min, max, value) => {
        const validator = new Validator(value);
        validator.isNumber('Must be a number');
        validator.min(min, `Must be at least ${min}`);
        validator.max(max, `Must not exceed ${max}`);
        return validator.validate();
    },
    
    /**
     * Validate enum value
     */
    enumValue: (allowedValues, value) => {
        const validator = new Validator(value);
        validator.oneOf(allowedValues, `Must be one of: ${allowedValues.join(', ')}`);
        return validator.validate();
    }
};
