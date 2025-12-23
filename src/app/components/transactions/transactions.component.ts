import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterModule } from '@angular/router';

interface Transaction {
  id: number;
  name: string;
  type: 'expense' | 'income' | 'transfer';
  amount: number;
  date: Date;
  category: string;
  icon: string;
  status: 'completed' | 'pending' | 'failed';
  description?: string;
}

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatTabsModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatProgressSpinnerModule,
    RouterModule
  ],
  templateUrl: './transactions.component.html',
  styleUrls: ['./transactions.component.css']
})
export class TransactionsComponent implements OnInit {
  transactions: Transaction[] = [];
  filteredTransactions: Transaction[] = [];
  isLoading = false;
  selectedFilter = 'all';
  searchTerm = '';
  selectedCategory = 'all';
  startDate: Date | null = null;
  endDate: Date | null = null;

  categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'shopping', label: 'Shopping' },
    { value: 'food', label: 'Food & Dining' },
    { value: 'transport', label: 'Transport' },
    { value: 'entertainment', label: 'Entertainment' },
    { value: 'bills', label: 'Bills & Utilities' },
    { value: 'income', label: 'Income' },
    { value: 'transfer', label: 'Transfers' }
  ];

  filters = [
    { value: 'all', label: 'All Transactions' },
    { value: 'expense', label: 'Expenses' },
    { value: 'income', label: 'Income' },
    { value: 'transfer', label: 'Transfers' }
  ];

  stats = {
    totalIncome: 0,
    totalExpenses: 0,
    balance: 0
  };

  ngOnInit(): void {
    this.loadTransactions();
    this.calculateStats();
  }

  loadTransactions(): void {
    this.isLoading = true;

    // Mock data
    setTimeout(() => {
      this.transactions = [
        {
          id: 1,
          name: 'Netflix Subscription',
          type: 'expense',
          amount: -15.99,
          date: new Date('2024-01-15'),
          category: 'entertainment',
          icon: 'tv',
          status: 'completed',
          description: 'Monthly subscription'
        },
        {
          id: 2,
          name: 'Salary Deposit',
          type: 'income',
          amount: 3500.00,
          date: new Date('2024-01-14'),
          category: 'income',
          icon: 'account_balance',
          status: 'completed',
          description: 'Monthly salary'
        },
        {
          id: 3,
          name: 'Grocery Store',
          type: 'expense',
          amount: -128.75,
          date: new Date('2024-01-13'),
          category: 'food',
          icon: 'shopping_cart',
          status: 'completed',
          description: 'Weekly groceries'
        },
        {
          id: 4,
          name: 'Uber Ride',
          type: 'expense',
          amount: -24.50,
          date: new Date('2024-01-12'),
          category: 'transport',
          icon: 'directions_car',
          status: 'completed'
        },
        {
          id: 5,
          name: 'Transfer to John',
          type: 'transfer',
          amount: -250.00,
          date: new Date('2024-01-11'),
          category: 'transfer',
          icon: 'swap_horiz',
          status: 'completed',
          description: 'Loan repayment'
        },
        {
          id: 6,
          name: 'Amazon Purchase',
          type: 'expense',
          amount: -89.99,
          date: new Date('2024-01-10'),
          category: 'shopping',
          icon: 'shopping_bag',
          status: 'pending'
        },
        {
          id: 7,
          name: 'Electricity Bill',
          type: 'expense',
          amount: -120.50,
          date: new Date('2024-01-09'),
          category: 'bills',
          icon: 'bolt',
          status: 'completed'
        },
        {
          id: 8,
          name: 'Freelance Payment',
          type: 'income',
          amount: 850.00,
          date: new Date('2024-01-08'),
          category: 'income',
          icon: 'work',
          status: 'completed'
        }
      ];

      this.filteredTransactions = [...this.transactions];
      this.isLoading = false;
    }, 1000);
  }

  calculateStats(): void {
    this.stats.totalIncome = this.transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    this.stats.totalExpenses = Math.abs(this.transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0));

    this.stats.balance = this.stats.totalIncome - this.stats.totalExpenses;
  }

  applyFilters(): void {
    this.filteredTransactions = this.transactions.filter(transaction => {
      // Filter by type
      if (this.selectedFilter !== 'all' && transaction.type !== this.selectedFilter) {
        return false;
      }

      // Filter by category
      if (this.selectedCategory !== 'all' && transaction.category !== this.selectedCategory) {
        return false;
      }

      // Filter by search term
      if (this.searchTerm &&
          !transaction.name.toLowerCase().includes(this.searchTerm.toLowerCase()) &&
          !transaction.description?.toLowerCase().includes(this.searchTerm.toLowerCase())) {
        return false;
      }

      // Filter by date range
      if (this.startDate && transaction.date < this.startDate) {
        return false;
      }

      if (this.endDate && transaction.date > this.endDate) {
        return false;
      }

      return true;
    });
  }

  clearFilters(): void {
    this.selectedFilter = 'all';
    this.selectedCategory = 'all';
    this.searchTerm = '';
    this.startDate = null;
    this.endDate = null;
    this.applyFilters();
  }

  exportTransactions(): void {
    // Simulate export
    console.log('Exporting transactions...');
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'completed': return '#2ed573';
      case 'pending': return '#ffa502';
      case 'failed': return '#ff4757';
      default: return '#666';
    }
  }

  getCategoryIcon(category: string): string {
    const icons: { [key: string]: string } = {
      shopping: 'shopping_bag',
      food: 'restaurant',
      transport: 'directions_car',
      entertainment: 'tv',
      bills: 'receipt',
      income: 'account_balance',
      transfer: 'swap_horiz'
    };
    return icons[category] || 'receipt';
  }

  formatDate(date: Date): string {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(date);
  }
}

