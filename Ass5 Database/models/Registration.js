const mongoose = require('mongoose');

const RegistrationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      match: [/^[A-Za-z ]+$/, 'Name should contain letters and spaces only']
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Email is invalid']
    },
    mobile: {
      type: String,
      required: [true, 'Mobile number is required'],
      validate: {
        validator: function(v){
          // Keep digits only, require exactly 10 digits
          const digits = (v || '').replace(/\D/g, '');
          return digits.length === 10;
        },
        message: 'Mobile must be exactly 10 digits'
      }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Registration', RegistrationSchema);
