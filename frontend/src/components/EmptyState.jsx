import React from 'react'
import { motion } from 'framer-motion'
import {
  Package,
  FileText,
  Users,
  Search,
  Inbox,
  Calendar,
  AlertCircle,
  Plus,
  RefreshCw,
  Database,
  FolderOpen,
  ClipboardList,
  TrendingUp,
  Building,
  Zap,
  Settings,
  Filter,
  X
} from 'lucide-react'

const EmptyState = ({ 
  type = 'default', 
  title, 
  description, 
  actionText, 
  onAction,
  icon,
  size = 'medium',
  animated = true
}) => {
  const getEmptyStateConfig = (type) => {
    switch (type) {
      case 'projects':
        return {
          icon: Building,
          title: 'Belum ada Proyek',
          description: 'Mulai dengan membuat proyek baru untuk melacak progress dan manajemen tim.',
          actionText: 'Buat Proyek Baru',
          color: 'text-blue-500'
        }
      case 'tasks':
        return {
          icon: ClipboardList,
          title: 'Belum ada Task',
          description: 'Tidak ada task yang tersedia. Buat task baru untuk memulai manajemen pekerjaan.',
          actionText: 'Buat Task Baru',
          color: 'text-orange-500'
        }
      case 'purchase-requests':
        return {
          icon: Package,
          title: 'Belum ada Purchase Request',
          description: 'Tidak ada permintaan pembelian yang dibuat. Buat PR baru untuk memulai proses procurement.',
          actionText: 'Buat PR Baru',
          color: 'text-purple-500'
        }
      case 'vendors':
        return {
          icon: Users,
          title: 'Belum ada Vendor',
          description: 'Tidak ada vendor yang terdaftar. Tambahkan vendor untuk memulai manajemen supplier.',
          actionText: 'Tambah Vendor',
          color: 'text-green-500'
        }
      case 'documents':
        return {
          icon: FileText,
          title: 'Belum ada Dokumen',
          description: 'Tidak ada dokumen yang diunggah. Unggah dokumen untuk memulai manajemen file.',
          actionText: 'Unggah Dokumen',
          color: 'text-indigo-500'
        }
      case 'reports':
        return {
          icon: TrendingUp,
          title: 'Belum ada Laporan',
          description: 'Tidak ada laporan yang tersedia. Generate laporan untuk melihat analisis data.',
          actionText: 'Generate Laporan',
          color: 'text-red-500'
        }
      case 'notifications':
        return {
          icon: AlertCircle,
          title: 'Tidak ada Notifikasi',
          description: 'Semua notifikasi sudah dibaca. Anda akan menerima notifikasi baru ketika ada aktivitas.',
          actionText: null,
          color: 'text-yellow-500'
        }
      case 'search':
        return {
          icon: Search,
          title: 'Tidak ada Hasil Pencarian',
          description: 'Tidak ada hasil yang ditemukan untuk pencarian Anda. Coba kata kunci yang berbeda.',
          actionText: 'Clear Search',
          color: 'text-gray-500'
        }
      case 'filter':
        return {
          icon: Filter,
          title: 'Tidak ada Data yang Cocok',
          description: 'Tidak ada data yang cocok dengan filter yang dipilih. Sesuaikan filter untuk melihat hasil.',
          actionText: 'Reset Filter',
          color: 'text-gray-500'
        }
      case 'data':
        return {
          icon: Database,
          title: 'Tidak ada Data',
          description: 'Tidak ada data yang tersedia. Tambahkan data untuk mulai analisis.',
          actionText: 'Import Data',
          color: 'text-cyan-500'
        }
      case 'calendar':
        return {
          icon: Calendar,
          title: 'Tidak ada Jadwal',
          description: 'Tidak ada jadwal yang tersedia. Tambahkan jadwal untuk memulai manajemen waktu.',
          actionText: 'Tambah Jadwal',
          color: 'text-pink-500'
        }
      case 'settings':
        return {
          icon: Settings,
          title: 'Tidak ada Pengaturan',
          description: 'Tidak ada pengaturan yang tersedia. Konfigurasi pengaturan untuk kustomisasi sistem.',
          actionText: 'Konfigurasi Pengaturan',
          color: 'text-gray-500'
        }
      case 'error':
        return {
          icon: X,
          title: 'Terjadi Kesalahan',
          description: 'Terjadi kesalahan saat memuat data. Refresh halaman atau coba lagi nanti.',
          actionText: 'Refresh',
          color: 'text-red-500'
        }
      case 'loading':
        return {
          icon: RefreshCw,
          title: 'Memuat Data...',
          description: 'Sedang memuat data. Mohon tunggu sebentar.',
          actionText: null,
          color: 'text-blue-500'
        }
      default:
        return {
          icon: Inbox,
          title: 'Tidak ada Data',
          description: 'Tidak ada data yang tersedia saat ini.',
          actionText: null,
          color: 'text-gray-500'
        }
    }
  }

  const config = getEmptyStateConfig(type)
  const Icon = icon || config.icon
  const finalTitle = title || config.title
  const finalDescription = description || config.description
  const finalActionText = actionText || config.actionText
  const iconColor = config.color

  const getSizeClasses = () => {
    switch (size) {
      case 'small':
        return 'max-w-sm'
      case 'large':
        return 'max-w-2xl'
      default:
        return 'max-w-md'
    }
  }

  const getIconSize = () => {
    switch (size) {
      case 'small':
        return 'w-12 h-12'
      case 'large':
        return 'w-24 h-24'
      default:
        return 'w-16 h-16'
    }
  }

  const containerVariants = {
    hidden: {
      opacity: 0,
      scale: 0.9,
      y: 20
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 25,
        stiffness: 300,
        duration: 0.6
      }
    }
  }

  const iconVariants = {
    hidden: {
      opacity: 0,
      scale: 0,
      rotate: -180
    },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        type: 'spring',
        damping: 20,
        stiffness: 300,
        duration: 0.8,
        delay: 0.2
      }
    }
  }

  const contentVariants = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.4
      }
    }
  }

  const actionVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring',
        damping: 20,
        stiffness: 300,
        duration: 0.5,
        delay: 0.6
      }
    }
  }

  const AnimatedComponent = animated ? motion.div : 'div'
  const animatedProps = animated ? {
    variants: containerVariants,
    initial: 'hidden',
    animate: 'visible'
  } : {}

  const AnimatedIconComponent = animated ? motion.div : 'div'
  const animatedIconProps = animated ? {
    variants: iconVariants,
    initial: 'hidden',
    animate: 'visible'
  } : {}

  const AnimatedContentComponent = animated ? motion.div : 'div'
  const animatedContentProps = animated ? {
    variants: contentVariants,
    initial: 'hidden',
    animate: 'visible'
  } : {}

  const AnimatedActionComponent = animated ? motion.button : 'button'
  const animatedActionProps = animated ? {
    variants: actionVariants,
    initial: 'hidden',
    animate: 'visible',
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.95 }
  } : {}

  if (type === 'loading') {
    return (
      <AnimatedComponent
        className={`flex flex-col items-center justify-center p-8 ${getSizeClasses()}`}
        {...animatedProps}
      >
        <AnimatedIconComponent className="mb-4" {...animatedIconProps}>
          <Icon className={`${getIconSize()} ${iconColor} animate-spin`} />
        </AnimatedIconComponent>
        <AnimatedContentComponent className="text-center" {...animatedContentProps}>
          <h3 className={`text-lg font-semibold text-gray-900 mb-2`}>
            {finalTitle}
          </h3>
          <p className="text-gray-600">
            {finalDescription}
          </p>
        </AnimatedContentComponent>
      </AnimatedComponent>
    )
  }

  return (
    <AnimatedComponent
      className={`flex flex-col items-center justify-center p-8 ${getSizeClasses()}`}
      {...animatedProps}
    >
      {/* Icon with animation */}
      <AnimatedIconComponent className="mb-6" {...animatedIconProps}>
        <div className={`p-4 bg-gray-100 rounded-full ${animated ? 'hover:bg-gray-200 transition-colors' : ''}`}>
          <Icon className={`${getIconSize()} ${iconColor}`} />
        </div>
      </AnimatedIconComponent>

      {/* Content */}
      <AnimatedContentComponent className="text-center" {...animatedContentProps}>
        <h3 className={`text-xl font-semibold text-gray-900 mb-3`}>
          {finalTitle}
        </h3>
        <p className="text-gray-600 mb-6 max-w-md">
          {finalDescription}
        </p>
      </AnimatedContentComponent>

      {/* Action Button */}
      {finalActionText && onAction && (
        <AnimatedActionComponent
          onClick={onAction}
          className={`px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-medium rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-200 shadow-md hover:shadow-lg flex items-center space-x-2`}
          {...animatedActionProps}
        >
          <Plus className="w-4 h-4" />
          <span>{finalActionText}</span>
        </AnimatedActionComponent>
      )}

      {/* Decorative Elements */}
      {animated && (
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-1/4 left-1/4 w-2 h-2 bg-orange-200 rounded-full"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.8, 0.3]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
          <motion.div
            className="absolute top-3/4 right-1/4 w-3 h-3 bg-yellow-200 rounded-full"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.5
            }}
          />
          <motion.div
            className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-orange-300 rounded-full"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.7, 0.3]
            }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1
            }}
          />
        </div>
      )}
    </AnimatedComponent>
  )
}

// Specialized Empty State Components
export const ProjectEmptyState = ({ onCreateProject }) => (
  <EmptyState
    type="projects"
    onAction={onCreateProject}
    size="large"
  />
)

export const TaskEmptyState = ({ onCreateTask }) => (
  <EmptyState
    type="tasks"
    onAction={onCreateTask}
    size="medium"
  />
)

export const PurchaseRequestEmptyState = ({ onCreatePR }) => (
  <EmptyState
    type="purchase-requests"
    onAction={onCreatePR}
    size="medium"
  />
)

export const VendorEmptyState = ({ onAddVendor }) => (
  <EmptyState
    type="vendors"
    onAction={onAddVendor}
    size="medium"
  />
)

export const DocumentEmptyState = ({ onUploadDocument }) => (
  <EmptyState
    type="documents"
    onAction={onUploadDocument}
    size="medium"
  />
)

export const SearchEmptyState = ({ onClearSearch }) => (
  <EmptyState
    type="search"
    onAction={onClearSearch}
    size="small"
  />
)

export const FilterEmptyState = ({ onResetFilter }) => (
  <EmptyState
    type="filter"
    onAction={onResetFilter}
    size="small"
  />
)

export const ErrorEmptyState = ({ onRetry }) => (
  <EmptyState
    type="error"
    onAction={onRetry}
    size="medium"
  />
)

export const LoadingEmptyState = () => (
  <EmptyState
    type="loading"
    size="medium"
  />
)

export default EmptyState
