import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  AccountIcon,
  OrdersIcon,
  MembershipIcon,
  WardrobeIcon,
  ColourPaletteIcon,
  GiftingIcon,
} from './NavIcons';

export const AccountNav = () => (
  <nav className="account-nav vs-account-nav" aria-label="Account">
    <p className="account-nav-heading">MY VISHREA</p>
    <NavLink to="/account" end>
      <span className="vs-anav-icon"><AccountIcon /></span>
      <span>Overview</span>
    </NavLink>
    <a
      href="#size-profiles"
      onClick={(e) => {
        const el = document.getElementById('size-profiles');
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }}
    >
      <span className="vs-anav-icon"><AccountIcon /></span>
      <span>Wearer profiles</span>
    </a>
    <NavLink to="/orders">
      <span className="vs-anav-icon"><OrdersIcon /></span>
      <span>Orders &amp; exchanges</span>
    </NavLink>
    <NavLink to="/membership">
      <span className="vs-anav-icon"><MembershipIcon /></span>
      <span>Membership &amp; credits</span>
    </NavLink>
    <NavLink to="/wardrobe">
      <span className="vs-anav-icon"><WardrobeIcon /></span>
      <span>Wardrobe Bag</span>
    </NavLink>
    <Link
      to="/account#referrals"
      onClick={(e) => {
        const el = document.getElementById('referrals');
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }}
    >
      <span className="vs-anav-icon"><GiftingIcon /></span>
      <span>Refer a friend</span>
    </Link>
    <NavLink to="/skin-tone">
      <span className="vs-anav-icon"><ColourPaletteIcon /></span>
      <span>Colour profile</span>
    </NavLink>
  </nav>
);

export const STATUS_LABEL = {
  pending: 'Awaiting payment',
  paid: 'Paid',
  failed: 'Payment failed',
  cancelled: 'Cancelled',
  expired: 'Payment window closed',
  refund_required: 'Refund in progress',
  refunded: 'Refunded',
  pending_payment: 'Awaiting payment',
  processing: 'Preparing',
  packed: 'Packed',
  dispatched: 'Dispatched',
  delivered: 'Delivered',
};

export const statusTone = (s) => (['paid', 'delivered', 'dispatched', 'processing', 'packed'].includes(s) ? 'good' : ['pending', 'pending_payment', 'refund_required'].includes(s) ? 'warn' : 'bad');
