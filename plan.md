# EdgeWords Demo Site Shopping Cart Test Plan

## Application Overview

The EdgeWords demo site is an e-commerce platform that features a shopping cart system for purchasing various products. The cart functionality includes:

- Adding products to cart
- Updating product quantities
- Applying coupon codes
- Calculating shipping costs
- Order total calculation
- Checkout process integration

## Test Scenarios

### 1. Adding Products to Cart

**Seed:** Empty cart state

#### 1.1 Add Single Product to Empty Cart
**Steps:**
1. Navigate to the EdgeWords demo site homepage
2. Find and click on a product (e.g., "Cap")
3. Click "Add to cart" button
4. View cart

**Expected Results:**
- Product appears in cart with correct name
- Quantity shows as 1
- Individual item price is correct (£16.00 for Cap)
- Subtotal reflects single item price
- Cart icon in header updates with item count and total

#### 1.2 Add Multiple Quantities of Same Product
**Steps:**
1. Navigate to a product page
2. Set quantity to 3 using quantity spinner
3. Click "Add to cart"
4. View cart

**Expected Results:**
- Product appears in cart with specified quantity
- Subtotal reflects quantity × item price
- Cart icon updates with correct total items

#### 1.3 Add Multiple Different Products
**Steps:**
1. Add first product to cart
2. Navigate to different product page
3. Add second product to cart
4. View cart

**Expected Results:**
- Both products appear in cart
- Each product has correct individual price
- Subtotal reflects sum of all items
- Cart icon shows correct total item count

### 2. Cart Manipulation

#### 2.1 Update Product Quantities
**Steps:**
1. Add product to cart
2. View cart
3. Change quantity using spinner control
4. Click "Update cart"

**Expected Results:**
- Quantity updates successfully
- Subtotal recalculates correctly
- Cart totals update accordingly
- Update cart button becomes enabled when changes made

#### 2.2 Remove Products
**Steps:**
1. Add multiple products to cart
2. Click '×' remove button for one product
3. Observe cart updates

**Expected Results:**
- Selected product removes from cart
- Cart totals recalculate
- Cart icon updates
- Empty cart message shows if last item removed

### 3. Cart Calculations

#### 3.1 Shipping Calculation
**Steps:**
1. Add product to cart
2. View cart
3. Observe shipping section
4. Click "Calculate shipping" if available

**Expected Results:**
- Default shipping rate (£3.95) appears
- Shipping cost adds to subtotal correctly
- Total includes product cost + shipping

#### 3.2 Coupon Application
**Steps:**
1. Add product to cart
2. Enter coupon code in coupon field
3. Click "Apply coupon"

**Expected Results:**
- System attempts to validate coupon
- Error message if invalid coupon
- Cart totals update if valid coupon

### 4. Cart Persistence

#### 4.1 Cart State Persistence
**Steps:**
1. Add items to cart
2. Refresh page
3. Navigate to different pages and return to cart

**Expected Results:**
- Cart contents remain unchanged after refresh
- Cart contents persist during site navigation
- Cart totals remain accurate

### 5. Cart Error Handling

#### 5.1 Invalid Quantity Updates
**Steps:**
1. Add product to cart
2. Attempt to set invalid quantities (e.g., 0, negative numbers, non-numeric values)

**Expected Results:**
- System prevents invalid quantity inputs
- Appropriate error messages display
- Cart maintains previous valid state

### 6. Cart-to-Checkout Flow

#### 6.1 Proceed to Checkout
**Steps:**
1. Add items to cart
2. Click "Proceed to checkout"

**Expected Results:**
- Successfully redirects to checkout page
- Cart items and totals carry over to checkout
- Shipping options available for selection

## Test Assumptions
- Testing performed on latest version of supported browsers
- Test environment matches production configuration
- Testing starts with empty cart state
- No real orders will be fulfilled (demo site)

## Test Data Requirements
- Various product types (accessories, clothing)
- Different price points
- Valid and invalid coupon codes
- Multiple shipping options
- Various quantity combinations