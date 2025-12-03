/**
 * BUTUAN CITY ETRACS - MAIN JAVASCRIPT
 * Modern Government E-Services Portal
 * Vanilla JavaScript (ES6+) - No external dependencies
 */

// ============================================
// GLOBAL STATE MANAGEMENT
// ============================================

const AppState = {
  currentStep: 1,
  totalSteps: 7,
  formData: {},
  uploadedFiles: [],
  darkMode: localStorage.getItem('darkMode') === 'true',
  currentPage: 1,
  itemsPerPage: 10,
  sortColumn: null,
  sortDirection: 'asc',
  transactions: []
};

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  console.log('ETRACS Portal Initialized');
  
  // Initialize all components
  initDarkMode();
  initNavigation();
  initTooltips();
  initBackToTop();
  initFormValidation();
  initWizard();
  initFileUpload();
  initPasswordToggle();
  initPasswordStrength();
  initTables();
  initModals();
  initAccordions();
  initToasts();
  initSearchFilters();
  initCharacterCounter();
  initDatePickers();
  initAutoSave();
  
  // Add smooth scroll behavior
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', smoothScroll);
  });
});

// ============================================
// DARK MODE
// ============================================

/**
 * Initialize dark mode functionality
 * Reads from localStorage and applies saved preference
 */
function initDarkMode() {
  const darkModeToggle = document.getElementById('darkModeToggle');
  
  if (darkModeToggle) {
    // Apply saved preference
    if (AppState.darkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
      updateDarkModeIcon(darkModeToggle, true);
    }
    
    // Toggle dark mode on click
    darkModeToggle.addEventListener('click', () => {
      AppState.darkMode = !AppState.darkMode;
      localStorage.setItem('darkMode', AppState.darkMode);
      
      if (AppState.darkMode) {
        document.documentElement.setAttribute('data-theme', 'dark');
        updateDarkModeIcon(darkModeToggle, true);
      } else {
        document.documentElement.removeAttribute('data-theme');
        updateDarkModeIcon(darkModeToggle, false);
      }
      
      // Smooth transition
      document.documentElement.style.transition = 'background-color 0.3s ease, color 0.3s ease';
      setTimeout(() => {
        document.documentElement.style.transition = '';
      }, 300);
    });
  }
}

/**
 * Update dark mode icon based on current state
 */
function updateDarkModeIcon(button, isDark) {
  const icon = button.querySelector('i');
  if (icon) {
    icon.className = isDark ? 'bi bi-sun-fill' : 'bi bi-moon-fill';
  }
}

// ============================================
// NAVIGATION
// ============================================

/**
 * Initialize navigation components
 * Handles mobile menu, active states, and sticky header
 */
function initNavigation() {
  const navbar = document.querySelector('.navbar');
  
  // Sticky navbar on scroll
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
      } else {
        navbar.style.boxShadow = '';
      }
    });
  }
  
  // Mobile menu toggle
  const navbarToggler = document.querySelector('.navbar-toggler');
  const navbarCollapse = document.querySelector('.navbar-collapse');
  
  if (navbarToggler && navbarCollapse) {
    navbarToggler.addEventListener('click', () => {
      navbarCollapse.classList.toggle('show');
    });
  }
  
  // Set active nav item based on current page
  setActiveNavItem();
}

/**
 * Set active navigation item based on current URL
 */
function setActiveNavItem() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// ============================================
// BACK TO TOP BUTTON
// ============================================

/**
 * Initialize back-to-top button functionality
 * Shows button after scrolling down 300px
 */
function initBackToTop() {
  const backToTopBtn = document.getElementById('backToTop');
  
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    });
    
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

// ============================================
// SMOOTH SCROLL
// ============================================

/**
 * Smooth scroll to anchor links
 */
function smoothScroll(e) {
  const href = this.getAttribute('href');
  
  if (href.startsWith('#')) {
    e.preventDefault();
    const target = document.querySelector(href);
    
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }
}

// ============================================
// TOOLTIPS
// ============================================

/**
 * Initialize Bootstrap tooltips
 * Provides hover information for complex UI elements
 */
function initTooltips() {
  // Using native title attribute for simple tooltips
  // For production, consider Bootstrap's tooltip component
  const tooltipElements = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  
  tooltipElements.forEach(element => {
    element.addEventListener('mouseenter', function() {
      const title = this.getAttribute('title') || this.getAttribute('data-bs-title');
      if (title) {
        showTooltip(this, title);
      }
    });
    
    element.addEventListener('mouseleave', function() {
      hideTooltip();
    });
  });
}

let tooltipTimeout;

function showTooltip(element, text) {
  // Remove existing tooltip
  hideTooltip();
  
  tooltipTimeout = setTimeout(() => {
    const tooltip = document.createElement('div');
    tooltip.className = 'custom-tooltip';
    tooltip.textContent = text;
    tooltip.id = 'activeTooltip';
    
    document.body.appendChild(tooltip);
    
    const rect = element.getBoundingClientRect();
    tooltip.style.position = 'absolute';
    tooltip.style.top = `${rect.top - tooltip.offsetHeight - 8}px`;
    tooltip.style.left = `${rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2)}px`;
    tooltip.style.zIndex = '10000';
    tooltip.style.background = '#212529';
    tooltip.style.color = 'white';
    tooltip.style.padding = '0.5rem 0.75rem';
    tooltip.style.borderRadius = '0.375rem';
    tooltip.style.fontSize = '0.875rem';
    tooltip.style.whiteSpace = 'nowrap';
    tooltip.style.opacity = '0';
    tooltip.style.transition = 'opacity 0.2s';
    
    setTimeout(() => {
      tooltip.style.opacity = '1';
    }, 10);
  }, 500);
}

function hideTooltip() {
  clearTimeout(tooltipTimeout);
  const tooltip = document.getElementById('activeTooltip');
  if (tooltip) {
    tooltip.remove();
  }
}

// ============================================
// FORM VALIDATION
// ============================================

/**
 * Initialize real-time form validation
 * Validates on blur and submit events
 */
function initFormValidation() {
  const forms = document.querySelectorAll('.needs-validation');
  
  forms.forEach(form => {
    // Validate on blur
    const inputs = form.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid')) {
          validateField(input);
        }
      });
    });
    
    // Validate on submit
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let isValid = true;
      inputs.forEach(input => {
        if (!validateField(input)) {
          isValid = false;
        }
      });
      
      if (isValid) {
        console.log('Form is valid, submitting...');
        showToast('Success', 'Form submitted successfully!', 'success');
        // Handle form submission
      } else {
        console.log('Form has errors');
        showToast('Error', 'Please fix the errors in the form.', 'error');
        // Focus on first error
        const firstError = form.querySelector('.is-invalid');
        if (firstError) {
          firstError.focus();
        }
      }
    });
  });
}

/**
 * Validate individual form field
 * Returns true if valid, false otherwise
 */
function validateField(field) {
  const value = field.value.trim();
  const type = field.type;
  const required = field.hasAttribute('required');
  
  // Remove previous validation states
  field.classList.remove('is-valid', 'is-invalid');
  
  // Check if empty and required
  if (required && value === '') {
    setFieldInvalid(field, 'This field is required');
    return false;
  }
  
  // Skip validation if field is empty and not required
  if (value === '' && !required) {
    return true;
  }
  
  // Email validation
  if (type === 'email') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      setFieldInvalid(field, 'Please enter a valid email address');
      return false;
    }
  }
  
  // Phone validation (Philippine format)
  if (field.name === 'phone' || field.name === 'mobile') {
    const phoneRegex = /^(09|\+639)\d{9}$/;
    if (!phoneRegex.test(value.replace(/\s|-/g, ''))) {
      setFieldInvalid(field, 'Please enter a valid Philippine mobile number');
      return false;
    }
  }
  
  // Password validation
  if (type === 'password' && field.name === 'password') {
    if (value.length < 8) {
      setFieldInvalid(field, 'Password must be at least 8 characters long');
      return false;
    }
  }
  
  // Confirm password validation
  if (field.name === 'confirmPassword') {
    const passwordField = document.querySelector('input[name="password"]');
    if (passwordField && value !== passwordField.value) {
      setFieldInvalid(field, 'Passwords do not match');
      return false;
    }
  }
  
  // Number validation
  if (type === 'number') {
    const min = field.getAttribute('min');
    const max = field.getAttribute('max');
    
    if (min && parseFloat(value) < parseFloat(min)) {
      setFieldInvalid(field, `Value must be at least ${min}`);
      return false;
    }
    
    if (max && parseFloat(value) > parseFloat(max)) {
      setFieldInvalid(field, `Value must be at most ${max}`);
      return false;
    }
  }
  
  // Field is valid
  setFieldValid(field);
  return true;
}

/**
 * Mark field as invalid with error message
 */
function setFieldInvalid(field, message) {
  field.classList.add('is-invalid');
  field.classList.remove('is-valid');
  
  // Update or create feedback element
  let feedback = field.parentElement.querySelector('.invalid-feedback');
  if (!feedback) {
    feedback = document.createElement('div');
    feedback.className = 'invalid-feedback';
    field.parentElement.appendChild(feedback);
  }
  feedback.textContent = message;
  
  // Announce error to screen readers
  field.setAttribute('aria-invalid', 'true');
  field.setAttribute('aria-describedby', feedback.id || 'error-' + field.name);
}

/**
 * Mark field as valid
 */
function setFieldValid(field) {
  field.classList.add('is-valid');
  field.classList.remove('is-invalid');
  field.removeAttribute('aria-invalid');
}

// ============================================
// MULTI-STEP WIZARD
// ============================================

/**
 * Initialize multi-step form wizard
 * Handles navigation between form steps with validation
 */
function initWizard() {
  const wizard = document.querySelector('.wizard-container');
  if (!wizard) return;
  
  const steps = wizard.querySelectorAll('.wizard-step');
  const stepContents = wizard.querySelectorAll('.wizard-step-content');
  const nextBtn = document.getElementById('wizardNext');
  const prevBtn = document.getElementById('wizardPrev');
  const submitBtn = document.getElementById('wizardSubmit');
  
  // Show initial step
  showStep(AppState.currentStep);
  
  // Next button
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (validateCurrentStep()) {
        saveStepData();
        AppState.currentStep++;
        showStep(AppState.currentStep);
      }
    });
  }
  
  // Previous button
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      AppState.currentStep--;
      showStep(AppState.currentStep);
    });
  }
  
  // Submit button
  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      if (validateCurrentStep()) {
        saveStepData();
        submitWizardForm();
      }
    });
  }
  
  // Click on step numbers to navigate
  steps.forEach((step, index) => {
    step.addEventListener('click', () => {
      const stepNumber = index + 1;
      if (stepNumber < AppState.currentStep || step.classList.contains('completed')) {
        AppState.currentStep = stepNumber;
        showStep(AppState.currentStep);
      }
    });
  });
}

/**
 * Show specific wizard step
 */
function showStep(stepNumber) {
  const wizard = document.querySelector('.wizard-container');
  if (!wizard) return;
  
  const steps = wizard.querySelectorAll('.wizard-step');
  const stepContents = wizard.querySelectorAll('.wizard-step-content');
  const nextBtn = document.getElementById('wizardNext');
  const prevBtn = document.getElementById('wizardPrev');
  const submitBtn = document.getElementById('wizardSubmit');
  
  // Update step indicators
  steps.forEach((step, index) => {
    const num = index + 1;
    step.classList.remove('active', 'completed');
    
    if (num === stepNumber) {
      step.classList.add('active');
    } else if (num < stepNumber) {
      step.classList.add('completed');
    }
  });
  
  // Update step content
  stepContents.forEach((content, index) => {
    content.classList.remove('active');
    if (index === stepNumber - 1) {
      content.classList.add('active');
    }
  });
  
  // Update button visibility
  if (prevBtn) {
    prevBtn.style.display = stepNumber === 1 ? 'none' : 'inline-flex';
  }
  
  if (nextBtn && submitBtn) {
    if (stepNumber === steps.length) {
      nextBtn.style.display = 'none';
      submitBtn.style.display = 'inline-flex';
    } else {
      nextBtn.style.display = 'inline-flex';
      submitBtn.style.display = 'none';
    }
  }
  
  // Scroll to top of wizard
  wizard.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/**
 * Validate current step before proceeding
 */
function validateCurrentStep() {
  const wizard = document.querySelector('.wizard-container');
  if (!wizard) return true;
  
  const activeStep = wizard.querySelector('.wizard-step-content.active');
  const inputs = activeStep.querySelectorAll('input[required], textarea[required], select[required]');
  
  let isValid = true;
  inputs.forEach(input => {
    if (!validateField(input)) {
      isValid = false;
    }
  });
  
  return isValid;
}

/**
 * Save current step data to app state
 */
function saveStepData() {
  const wizard = document.querySelector('.wizard-container');
  if (!wizard) return;
  
  const activeStep = wizard.querySelector('.wizard-step-content.active');
  const inputs = activeStep.querySelectorAll('input, textarea, select');
  
  inputs.forEach(input => {
    if (input.type === 'checkbox') {
      AppState.formData[input.name] = input.checked;
    } else if (input.type === 'radio') {
      if (input.checked) {
        AppState.formData[input.name] = input.value;
      }
    } else {
      AppState.formData[input.name] = input.value;
    }
  });
  
  console.log('Saved step data:', AppState.formData);
}

/**
 * Submit wizard form
 */
function submitWizardForm() {
  console.log('Submitting wizard form:', AppState.formData);
  
  // Show loading state
  const submitBtn = document.getElementById('wizardSubmit');
  if (submitBtn) {
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Processing...';
    
    // Simulate API call
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      
      // Show success modal or toast
      showToast('Success', 'Application submitted successfully!', 'success');
      
      // Optionally redirect or reset form
      // window.location.href = 'transaction-tracking.html';
    }, 2000);
  }
}

// ============================================
// FILE UPLOAD
// ============================================

/**
 * Initialize drag-and-drop file upload
 */
function initFileUpload() {
  const uploadZones = document.querySelectorAll('.file-upload-zone');
  
  uploadZones.forEach(zone => {
    const input = zone.querySelector('input[type="file"]');
    const listContainer = zone.parentElement.querySelector('.uploaded-files-list');
    
    if (!input) return;
    
    // Click to upload
    zone.addEventListener('click', () => input.click());
    
    // Drag and drop events
    zone.addEventListener('dragover', (e) => {
      e.preventDefault();
      zone.classList.add('drag-over');
    });
    
    zone.addEventListener('dragleave', () => {
      zone.classList.remove('drag-over');
    });
    
    zone.addEventListener('drop', (e) => {
      e.preventDefault();
      zone.classList.remove('drag-over');
      
      const files = e.dataTransfer.files;
      handleFiles(files, listContainer);
    });
    
    // File input change
    input.addEventListener('change', (e) => {
      const files = e.target.files;
      handleFiles(files, listContainer);
    });
  });
}

/**
 * Handle uploaded files
 */
function handleFiles(files, listContainer) {
  Array.from(files).forEach(file => {
    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      showToast('Error', `${file.name} is too large. Maximum size is 5MB.`, 'error');
      return;
    }
    
    // Add to state
    const fileData = {
      id: Date.now() + Math.random(),
      name: file.name,
      size: formatFileSize(file.size),
      type: file.type,
      file: file
    };
    
    AppState.uploadedFiles.push(fileData);
    
    // Render file item
    if (listContainer) {
      renderFileItem(fileData, listContainer);
    }
    
    console.log('File uploaded:', fileData);
  });
}

/**
 * Render uploaded file item
 */
function renderFileItem(fileData, container) {
  const item = document.createElement('div');
  item.className = 'uploaded-file-item';
  item.dataset.fileId = fileData.id;
  
  item.innerHTML = `
    <div class="file-icon">
      <i class="bi bi-file-earmark-text"></i>
    </div>
    <div class="file-info">
      <div class="file-name">${fileData.name}</div>
      <div class="file-size">${fileData.size}</div>
    </div>
    <div class="file-actions">
      <button type="button" class="btn btn-sm btn-outline-primary" onclick="previewFile('${fileData.id}')">
        <i class="bi bi-eye"></i>
      </button>
      <button type="button" class="btn btn-sm btn-outline-danger" onclick="removeFile('${fileData.id}')">
        <i class="bi bi-trash"></i>
      </button>
    </div>
  `;
  
  container.appendChild(item);
}

/**
 * Preview uploaded file
 */
function previewFile(fileId) {
  const fileData = AppState.uploadedFiles.find(f => f.id == fileId);
  if (!fileData) return;
  
  console.log('Previewing file:', fileData);
  showToast('Info', `Preview for ${fileData.name} would open here.`, 'info');
  
  // In production, implement actual file preview (PDF, images, etc.)
}

/**
 * Remove uploaded file
 */
function removeFile(fileId) {
  AppState.uploadedFiles = AppState.uploadedFiles.filter(f => f.id != fileId);
  
  const item = document.querySelector(`[data-file-id="${fileId}"]`);
  if (item) {
    item.style.opacity = '0';
    item.style.transform = 'translateX(20px)';
    setTimeout(() => item.remove(), 300);
  }
  
  console.log('File removed:', fileId);
}

/**
 * Format file size in human-readable format
 */
function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// ============================================
// PASSWORD TOGGLE
// ============================================

/**
 * Initialize password visibility toggle
 */
function initPasswordToggle() {
  const toggleButtons = document.querySelectorAll('.toggle-password');
  
  toggleButtons.forEach(button => {
    button.addEventListener('click', function() {
      const input = this.parentElement.querySelector('input');
      const icon = this.querySelector('i');
      
      if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('bi-eye');
        icon.classList.add('bi-eye-slash');
      } else {
        input.type = 'password';
        icon.classList.remove('bi-eye-slash');
        icon.classList.add('bi-eye');
      }
    });
  });
}

// ============================================
// PASSWORD STRENGTH
// ============================================

/**
 * Initialize password strength indicator
 */
function initPasswordStrength() {
  const passwordInputs = document.querySelectorAll('input[name="password"]');
  
  passwordInputs.forEach(input => {
    const strengthContainer = input.parentElement.querySelector('.password-strength');
    if (!strengthContainer) return;
    
    input.addEventListener('input', function() {
      const password = this.value;
      const strength = calculatePasswordStrength(password);
      updatePasswordStrength(strengthContainer, strength);
    });
  });
}

/**
 * Calculate password strength
 * Returns: weak, medium, or strong
 */
function calculatePasswordStrength(password) {
  let strength = 0;
  
  if (password.length >= 8) strength++;
  if (password.length >= 12) strength++;
  if (/[a-z]/.test(password)) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^a-zA-Z0-9]/.test(password)) strength++;
  
  if (strength <= 2) return 'weak';
  if (strength <= 4) return 'medium';
  return 'strong';
}

/**
 * Update password strength UI
 */
function updatePasswordStrength(container, strength) {
  const fill = container.querySelector('.password-strength-fill');
  const text = container.querySelector('.password-strength-text');
  
  // Remove previous classes
  fill.className = 'password-strength-fill';
  text.className = 'password-strength-text';
  
  // Add new classes
  fill.classList.add(strength);
  text.classList.add(strength);
  
  // Update text
  const strengthText = {
    weak: 'Weak Password',
    medium: 'Medium Strength',
    strong: 'Strong Password'
  };
  
  text.textContent = strengthText[strength];
}

// ============================================
// TABLES (SORTING, FILTERING, PAGINATION)
// ============================================

/**
 * Initialize table functionality
 */
function initTables() {
  const tables = document.querySelectorAll('.table');
  
  tables.forEach(table => {
    // Initialize sorting
    const sortableHeaders = table.querySelectorAll('th.sortable');
    sortableHeaders.forEach(header => {
      header.addEventListener('click', () => sortTable(table, header));
    });
    
    // Initialize row actions
    const actionButtons = table.querySelectorAll('.table-actions button');
    actionButtons.forEach(button => {
      button.addEventListener('click', function(e) {
        e.stopPropagation();
        const action = this.dataset.action;
        const rowId = this.closest('tr').dataset.id;
        handleTableAction(action, rowId);
      });
    });
  });
  
  // Initialize pagination
  initPagination();
}

/**
 * Sort table by column
 */
function sortTable(table, header) {
  const tbody = table.querySelector('tbody');
  const rows = Array.from(tbody.querySelectorAll('tr'));
  const columnIndex = Array.from(header.parentElement.children).indexOf(header);
  
  // Determine sort direction
  const currentDirection = header.dataset.sortDirection || 'asc';
  const newDirection = currentDirection === 'asc' ? 'desc' : 'asc';
  
  // Update header classes
  table.querySelectorAll('th').forEach(th => {
    th.classList.remove('sorted');
    delete th.dataset.sortDirection;
  });
  header.classList.add('sorted');
  header.dataset.sortDirection = newDirection;
  
  // Update sort icon
  const sortIcon = header.querySelector('.sort-icon');
  if (sortIcon) {
    sortIcon.className = 'sort-icon bi bi-arrow-' + (newDirection === 'asc' ? 'up' : 'down');
  }
  
  // Sort rows
  rows.sort((a, b) => {
    const aValue = a.children[columnIndex].textContent.trim();
    const bValue = b.children[columnIndex].textContent.trim();
    
    // Try numeric comparison first
    const aNum = parseFloat(aValue.replace(/[^0-9.-]/g, ''));
    const bNum = parseFloat(bValue.replace(/[^0-9.-]/g, ''));
    
    if (!isNaN(aNum) && !isNaN(bNum)) {
      return newDirection === 'asc' ? aNum - bNum : bNum - aNum;
    }
    
    // String comparison
    return newDirection === 'asc' 
      ? aValue.localeCompare(bValue)
      : bValue.localeCompare(aValue);
  });
  
  // Re-append rows
  rows.forEach(row => tbody.appendChild(row));
}

/**
 * Handle table row actions
 */
function handleTableAction(action, rowId) {
  console.log(`Action: ${action}, Row ID: ${rowId}`);
  
  switch(action) {
    case 'view':
      showToast('Info', `Viewing details for ID: ${rowId}`, 'info');
      break;
    case 'edit':
      showToast('Info', `Editing record ID: ${rowId}`, 'info');
      break;
    case 'delete':
      if (confirm('Are you sure you want to delete this record?')) {
        showToast('Success', `Record ${rowId} deleted successfully`, 'success');
        // Remove row with animation
        const row = document.querySelector(`tr[data-id="${rowId}"]`);
        if (row) {
          row.style.opacity = '0';
          row.style.transform = 'translateX(20px)';
          setTimeout(() => row.remove(), 300);
        }
      }
      break;
  }
}

/**
 * Initialize pagination
 */
function initPagination() {
  const paginationContainers = document.querySelectorAll('.pagination-container');
  
  paginationContainers.forEach(container => {
    const pageLinks = container.querySelectorAll('.page-link');
    const itemsPerPageSelect = container.querySelector('.items-per-page');
    
    // Page link clicks
    pageLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = link.dataset.page;
        
        if (page === 'prev' && AppState.currentPage > 1) {
          AppState.currentPage--;
        } else if (page === 'next') {
          AppState.currentPage++;
        } else if (page) {
          AppState.currentPage = parseInt(page);
        }
        
        updatePagination();
        loadTableData();
      });
    });
    
    // Items per page change
    if (itemsPerPageSelect) {
      itemsPerPageSelect.addEventListener('change', function() {
        AppState.itemsPerPage = parseInt(this.value);
        AppState.currentPage = 1;
        updatePagination();
        loadTableData();
      });
    }
  });
}

/**
 * Update pagination UI
 */
function updatePagination() {
  const paginationContainers = document.querySelectorAll('.pagination');
  
  paginationContainers.forEach(pagination => {
    const pageItems = pagination.querySelectorAll('.page-item');
    
    pageItems.forEach(item => {
      const link = item.querySelector('.page-link');
      const page = link.dataset.page;
      
      item.classList.remove('active', 'disabled');
      
      if (page === String(AppState.currentPage)) {
        item.classList.add('active');
      }
      
      if (page === 'prev' && AppState.currentPage === 1) {
        item.classList.add('disabled');
      }
    });
  });
}

/**
 * Load table data (simulated)
 */
function loadTableData() {
  console.log(`Loading page ${AppState.currentPage} with ${AppState.itemsPerPage} items per page`);
  // In production, fetch data from API
}

// ============================================
// MODALS
// ============================================

/**
 * Initialize modal functionality
 */
function initModals() {
  // Close modal on backdrop click
  const modalBackdrops = document.querySelectorAll('.modal');
  
  modalBackdrops.forEach(modal => {
    modal.addEventListener('click', function(e) {
      if (e.target === this) {
        closeModal(this.id);
      }
    });
    
    // Close button
    const closeButtons = modal.querySelectorAll('[data-bs-dismiss="modal"]');
    closeButtons.forEach(button => {
      button.addEventListener('click', () => closeModal(modal.id));
    });
  });
  
  // ESC key to close modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const openModal = document.querySelector('.modal.show');
      if (openModal) {
        closeModal(openModal.id);
      }
    }
  });
}

/**
 * Open modal by ID
 */
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  
  modal.classList.add('show');
  modal.style.display = 'block';
  document.body.classList.add('modal-open');
  
  // Create backdrop
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop fade show';
  backdrop.id = 'modalBackdrop';
  document.body.appendChild(backdrop);
  
  // Trap focus inside modal (accessibility)
  trapFocus(modal);
}

/**
 * Close modal by ID
 */
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  
  modal.classList.remove('show');
  modal.style.display = 'none';
  document.body.classList.remove('modal-open');
  
  // Remove backdrop
  const backdrop = document.getElementById('modalBackdrop');
  if (backdrop) {
    backdrop.remove();
  }
}

/**
 * Trap focus inside modal (accessibility)
 */
function trapFocus(element) {
  const focusableElements = element.querySelectorAll(
    'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled])'
  );
  
  const firstFocusable = focusableElements[0];
  const lastFocusable = focusableElements[focusableElements.length - 1];
  
  firstFocusable.focus();
  
  element.addEventListener('keydown', function(e) {
    if (e.key !== 'Tab') return;
    
    if (e.shiftKey) {
      if (document.activeElement === firstFocusable) {
        e.preventDefault();
        lastFocusable.focus();
      }
    } else {
      if (document.activeElement === lastFocusable) {
        e.preventDefault();
        firstFocusable.focus();
      }
    }
  });
}

// ============================================
// ACCORDIONS
// ============================================

/**
 * Initialize accordion functionality
 */
function initAccordions() {
  const accordionButtons = document.querySelectorAll('.accordion-button');
  
  accordionButtons.forEach(button => {
    button.addEventListener('click', function() {
      const isExpanded = this.getAttribute('aria-expanded') === 'true';
      const targetId = this.getAttribute('data-bs-target').substring(1);
      const target = document.getElementById(targetId);
      
      if (!target) return;
      
      if (isExpanded) {
        // Collapse
        this.classList.add('collapsed');
        this.setAttribute('aria-expanded', 'false');
        target.classList.remove('show');
        target.style.height = target.scrollHeight + 'px';
        setTimeout(() => {
          target.style.height = '0px';
        }, 10);
      } else {
        // Expand
        this.classList.remove('collapsed');
        this.setAttribute('aria-expanded', 'true');
        target.style.height = target.scrollHeight + 'px';
        target.classList.add('show');
        
        // Remove inline height after transition
        setTimeout(() => {
          target.style.height = '';
        }, 300);
      }
    });
  });
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================

/**
 * Show toast notification
 * @param {string} title - Toast title
 * @param {string} message - Toast message
 * @param {string} type - Toast type (success, error, warning, info)
 */
function showToast(title, message, type = 'info') {
  // Create toast container if it doesn't exist
  let toastContainer = document.querySelector('.toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }
  
  // Create toast element
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.setAttribute('role', 'alert');
  toast.setAttribute('aria-live', 'assertive');
  toast.setAttribute('aria-atomic', 'true');
  
  // Toast icon map
  const icons = {
    success: 'bi-check-circle-fill',
    error: 'bi-x-circle-fill',
    warning: 'bi-exclamation-triangle-fill',
    info: 'bi-info-circle-fill'
  };
  
  toast.innerHTML = `
    <div class="toast-header">
      <i class="bi ${icons[type]} me-2"></i>
      <strong class="me-auto">${title}</strong>
      <button type="button" class="btn-close btn-close-white" data-bs-dismiss="toast"></button>
    </div>
    <div class="toast-body">
      ${message}
    </div>
  `;
  
  // Add to container
  toastContainer.appendChild(toast);
  
  // Close button functionality
  const closeBtn = toast.querySelector('[data-bs-dismiss="toast"]');
  closeBtn.addEventListener('click', () => removeToast(toast));
  
  // Auto-remove after 5 seconds
  setTimeout(() => removeToast(toast), 5000);
}

/**
 * Remove toast with animation
 */
function removeToast(toast) {
  toast.style.opacity = '0';
  toast.style.transform = 'translateX(100%)';
  setTimeout(() => toast.remove(), 300);
}

// ============================================
// SEARCH AND FILTERS
// ============================================

/**
 * Initialize search and filter functionality
 */
function initSearchFilters() {
  const searchInputs = document.querySelectorAll('.search-input, input[type="search"]');
  const filterSelects = document.querySelectorAll('.filter-select');
  
  // Search inputs with debounce
  searchInputs.forEach(input => {
    let debounceTimer;
    input.addEventListener('input', function() {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        performSearch(this.value);
      }, 300);
    });
  });
  
  // Filter selects
  filterSelects.forEach(select => {
    select.addEventListener('change', function() {
      applyFilter(this.name, this.value);
    });
  });
  
  // FAQ search
  const faqSearch = document.getElementById('faqSearch');
  if (faqSearch) {
    let debounceTimer;
    faqSearch.addEventListener('input', function() {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        filterFAQ(this.value);
      }, 300);
    });
  }
}

/**
 * Perform search
 */
function performSearch(query) {
  console.log('Searching for:', query);
  
  const table = document.querySelector('.table tbody');
  if (!table) return;
  
  const rows = table.querySelectorAll('tr');
  const searchTerm = query.toLowerCase();
  
  rows.forEach(row => {
    const text = row.textContent.toLowerCase();
    if (text.includes(searchTerm)) {
      row.style.display = '';
    } else {
      row.style.display = 'none';
    }
  });
}

/**
 * Apply filter
 */
function applyFilter(filterName, filterValue) {
  console.log(`Applying filter: ${filterName} = ${filterValue}`);
  
  const table = document.querySelector('.table tbody');
  if (!table) return;
  
  const rows = table.querySelectorAll('tr');
  
  rows.forEach(row => {
    if (filterValue === '' || filterValue === 'all') {
      row.style.display = '';
    } else {
      const cellValue = row.querySelector(`[data-${filterName}]`)?.dataset[filterName];
      if (cellValue === filterValue) {
        row.style.display = '';
      } else {
        row.style.display = 'none';
      }
    }
  });
}

/**
 * Filter FAQ based on search query
 */
function filterFAQ(query) {
  const accordionItems = document.querySelectorAll('.accordion-item');
  const searchTerm = query.toLowerCase();
  
  accordionItems.forEach(item => {
    const question = item.querySelector('.accordion-button').textContent.toLowerCase();
    const answer = item.querySelector('.accordion-body').textContent.toLowerCase();
    
    if (question.includes(searchTerm) || answer.includes(searchTerm)) {
      item.style.display = '';
    } else {
      item.style.display = 'none';
    }
  });
}

// ============================================
// CHARACTER COUNTER
// ============================================

/**
 * Initialize character counter for text inputs
 */
function initCharacterCounter() {
  const textareas = document.querySelectorAll('textarea[maxlength], input[maxlength]');
  
  textareas.forEach(textarea => {
    const maxLength = parseInt(textarea.getAttribute('maxlength'));
    
    // Create counter element
    const counter = document.createElement('div');
    counter.className = 'character-counter';
    textarea.parentElement.appendChild(counter);
    
    // Update counter
    const updateCounter = () => {
      const currentLength = textarea.value.length;
      counter.textContent = `${currentLength} / ${maxLength}`;
      
      // Change color based on proximity to limit
      counter.classList.remove('limit-approaching', 'limit-reached');
      if (currentLength >= maxLength) {
        counter.classList.add('limit-reached');
      } else if (currentLength >= maxLength * 0.9) {
        counter.classList.add('limit-approaching');
      }
    };
    
    textarea.addEventListener('input', updateCounter);
    updateCounter();
  });
}

// ============================================
// DATE PICKERS
// ============================================

/**
 * Initialize date pickers
 * Using native HTML5 date input for simplicity
 * For production, consider a library like flatpickr
 */
function initDatePickers() {
  const dateInputs = document.querySelectorAll('input[type="date"]');
  
  dateInputs.forEach(input => {
    // Set min date to today for future dates
    if (input.hasAttribute('data-min-today')) {
      const today = new Date().toISOString().split('T')[0];
      input.setAttribute('min', today);
    }
    
    // Set max date to today for past dates
    if (input.hasAttribute('data-max-today')) {
      const today = new Date().toISOString().split('T')[0];
      input.setAttribute('max', today);
    }
  });
}

// ============================================
// AUTO-SAVE
// ============================================

let autoSaveTimer;
let lastSaved = null;

/**
 * Initialize auto-save functionality
 * Saves form data to localStorage every 30 seconds
 */
function initAutoSave() {
  const autoSaveForms = document.querySelectorAll('.auto-save-form');
  
  autoSaveForms.forEach(form => {
    const formId = form.getAttribute('id') || 'default-form';
    
    // Load saved data on page load
    loadAutoSavedData(form, formId);
    
    // Auto-save every 30 seconds
    const inputs = form.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
      input.addEventListener('input', () => {
        clearTimeout(autoSaveTimer);
        autoSaveTimer = setTimeout(() => {
          saveFormData(form, formId);
        }, 30000); // 30 seconds
      });
    });
  });
}

/**
 * Save form data to localStorage
 */
function saveFormData(form, formId) {
  const formData = {};
  const inputs = form.querySelectorAll('input, textarea, select');
  
  inputs.forEach(input => {
    if (input.name) {
      if (input.type === 'checkbox') {
        formData[input.name] = input.checked;
      } else if (input.type === 'radio') {
        if (input.checked) {
          formData[input.name] = input.value;
        }
      } else {
        formData[input.name] = input.value;
      }
    }
  });
  
  localStorage.setItem(`etracs_form_${formId}`, JSON.stringify(formData));
  lastSaved = new Date();
  
  // Show save indicator
  showSaveIndicator();
  
  console.log('Form auto-saved:', formData);
}

/**
 * Load auto-saved data from localStorage
 */
function loadAutoSavedData(form, formId) {
  const savedData = localStorage.getItem(`etracs_form_${formId}`);
  
  if (savedData) {
    try {
      const formData = JSON.parse(savedData);
      
      Object.keys(formData).forEach(name => {
        const input = form.querySelector(`[name="${name}"]`);
        if (input) {
          if (input.type === 'checkbox') {
            input.checked = formData[name];
          } else if (input.type === 'radio') {
            if (input.value === formData[name]) {
              input.checked = true;
            }
          } else {
            input.value = formData[name];
          }
        }
      });
      
      console.log('Loaded auto-saved data:', formData);
      showToast('Info', 'Previous draft loaded successfully', 'info');
    } catch (e) {
      console.error('Error loading saved data:', e);
    }
  }
}

/**
 * Show save indicator
 */
function showSaveIndicator() {
  let indicator = document.getElementById('saveIndicator');
  
  if (!indicator) {
    indicator = document.createElement('div');
    indicator.id = 'saveIndicator';
    indicator.style.position = 'fixed';
    indicator.style.bottom = '6rem';
    indicator.style.right = '2rem';
    indicator.style.background = '#28a745';
    indicator.style.color = 'white';
    indicator.style.padding = '0.5rem 1rem';
    indicator.style.borderRadius = '0.5rem';
    indicator.style.fontSize = '0.875rem';
    indicator.style.boxShadow = '0 2px 8px rgba(0,0,0,0.2)';
    indicator.style.zIndex = '9999';
    indicator.style.opacity = '0';
    indicator.style.transition = 'opacity 0.3s';
    document.body.appendChild(indicator);
  }
  
  indicator.innerHTML = '<i class="bi bi-check-circle me-2"></i>Draft saved';
  indicator.style.opacity = '1';
  
  setTimeout(() => {
    indicator.style.opacity = '0';
  }, 2000);
}

/**
 * Clear auto-saved data
 */
function clearAutoSavedData(formId) {
  localStorage.removeItem(`etracs_form_${formId}`);
  console.log('Auto-saved data cleared for:', formId);
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Format currency (Philippine Peso)
 */
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP'
  }).format(amount);
}

/**
 * Format date
 */
function formatDate(date) {
  return new Intl.DateFormat('en-PH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(new Date(date));
}

/**
 * Format date and time
 */
function formatDateTime(date) {
  return new Intl.DateFormat('en-PH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(date));
}

/**
 * Copy text to clipboard
 */
function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    showToast('Success', 'Copied to clipboard!', 'success');
  }).catch(err => {
    console.error('Failed to copy:', err);
    showToast('Error', 'Failed to copy to clipboard', 'error');
  });
}

/**
 * Generate reference number
 */
function generateReferenceNumber() {
  const prefix = 'BCC';
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `${prefix}-${timestamp}-${random}`;
}

/**
 * Debounce function
 */
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// ============================================
// EXPORT FUNCTIONS (for inline use)
// ============================================

// Make functions available globally for inline onclick handlers
window.openModal = openModal;
window.closeModal = closeModal;
window.showToast = showToast;
window.previewFile = previewFile;
window.removeFile = removeFile;
window.copyToClipboard = copyToClipboard;
window.formatCurrency = formatCurrency;
window.formatDate = formatDate;
window.formatDateTime = formatDateTime;

// Log initialization complete
console.log('ETRACS Portal JavaScript initialized successfully');
