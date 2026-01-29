'use client'

import { useMemo, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Search,
  Phone,
  Mail,
  MapPin,
  Filter,
  ChevronLeft,
  ChevronRight,
  Download,
} from 'lucide-react'

const employeesData = [
  {
    id: 'EMP001',
    name: 'Rajesh Kumar',
    role: 'Regional Manager',
    department: 'Operations',
    store: 'Store #123',
    location: 'Mumbai',
    phone: '+91 98765 43210',
    email: 'rajesh.kumar@company.com',
    status: 'active',
    joinDate: '2020-01-15',
  },
  {
    id: 'EMP002',
    name: 'Priya Sharma',
    role: 'Sales Associate',
    department: 'Sales',
    store: 'Store #456',
    location: 'Delhi',
    phone: '+91 98765 43211',
    email: 'priya.sharma@company.com',
    status: 'active',
    joinDate: '2021-06-10',
  },
  {
    id: 'EMP003',
    name: 'Amit Patel',
    role: 'Cashier',
    department: 'Operations',
    store: 'Store #789',
    location: 'Bangalore',
    phone: '+91 98765 43212',
    email: 'amit.patel@company.com',
    status: 'active',
    joinDate: '2019-03-20',
  },
  {
    id: 'EMP004',
    name: 'Anjali Verma',
    role: 'Store Manager',
    department: 'Operations',
    store: 'Store #234',
    location: 'Hyderabad',
    phone: '+91 98765 43213',
    email: 'anjali.verma@company.com',
    status: 'active',
    joinDate: '2018-11-05',
  },
  {
    id: 'EMP005',
    name: 'Vikram Singh',
    role: 'Sales Associate',
    department: 'Sales',
    store: 'Store #567',
    location: 'Chennai',
    phone: '+91 98765 43214',
    email: 'vikram.singh@company.com',
    status: 'on-leave',
    joinDate: '2022-02-14',
  },
  {
    id: 'EMP006',
    name: 'Neha Gupta',
    role: 'HR Specialist',
    department: 'Human Resources',
    store: 'Corporate Office',
    location: 'Mumbai',
    phone: '+91 98765 43215',
    email: 'neha.gupta@company.com',
    status: 'active',
    joinDate: '2020-08-22',
  },
  {
    id: 'EMP007',
    name: 'Rohan Desai',
    role: 'Accountant',
    department: 'Finance',
    store: 'Corporate Office',
    location: 'Mumbai',
    phone: '+91 98765 43216',
    email: 'rohan.desai@company.com',
    status: 'active',
    joinDate: '2021-01-10',
  },
  {
    id: 'EMP008',
    name: 'Simran Kaur',
    role: 'Store Manager',
    department: 'Operations',
    store: 'Store #890',
    location: 'Pune',
    phone: '+91 98765 43217',
    email: 'simran.kaur@company.com',
    status: 'active',
    joinDate: '2019-05-17',
  },
]

export default function DirectoryPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('all')
  const [selectedLocation, setSelectedLocation] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  // Filtering logic
  const filteredEmployees = useMemo(() => {
    return employeesData.filter((emp) => {
      const matchesSearch =
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.id.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesDepartment =
        selectedDepartment === 'all' || emp.department === selectedDepartment
      const matchesLocation =
        selectedLocation === 'all' || emp.location === selectedLocation
      const matchesStatus = selectedStatus === 'all' || emp.status === selectedStatus

      return matchesSearch && matchesDepartment && matchesLocation && matchesStatus
    })
  }, [searchTerm, selectedDepartment, selectedLocation, selectedStatus])

  // Pagination
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedEmployees = filteredEmployees.slice(
    startIndex,
    startIndex + itemsPerPage
  )

  // Get unique values for filters
  const departments = ['all', ...new Set(employeesData.map((e) => e.department))]
  const locations = ['all', ...new Set(employeesData.map((e) => e.location))]
  const statuses = ['all', 'active', 'on-leave']

  const statusColorMap = {
    active: 'bg-emerald-500 text-black',
    'on-leave': 'bg-amber-500 text-black',
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-black mb-2">Employee Directory</h1>
        <p className="text-gray-600">Manage and search your organization's employee contacts</p>
      </div>

      {/* Search and Filters */}
      <Card className="bg-white border-slate-800 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
          {/* Search */}
          <div className="lg:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
              <Input
                type="search"
                placeholder="Search by name, email, or ID..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value)
                  setCurrentPage(1)
                }}
                className="pl-10 bg-blue-50 border-blue-200 text-sm"
              />
            </div>
          </div>

          {/* Department Filter */}
          <Select value={selectedDepartment} onValueChange={(val) => {
            setSelectedDepartment(val)
            setCurrentPage(1)
          }}>
            <SelectTrigger className="bg-blue-50 border-blue-200">
              <SelectValue placeholder="Department" />
            </SelectTrigger>
            <SelectContent>
              {departments.map((dept) => (
                <SelectItem key={dept} value={dept}>
                  {dept === 'all' ? 'All Departments' : dept}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Location Filter */}
          <Select value={selectedLocation} onValueChange={(val) => {
            setSelectedLocation(val)
            setCurrentPage(1)
          }}>
            <SelectTrigger className="bg-blue-50 border-blue-200">
              <SelectValue placeholder="Location" />
            </SelectTrigger>
            <SelectContent>
              {locations.map((loc) => (
                <SelectItem key={loc} value={loc}>
                  {loc === 'all' ? 'All Locations' : loc}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Status Filter */}
          <Select value={selectedStatus} onValueChange={(val) => {
            setSelectedStatus(val)
            setCurrentPage(1)
          }}>
            <SelectTrigger className="bg-blue-50 border-blue-200">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              {statuses.map((stat) => (
                <SelectItem key={stat} value={stat}>
                  {stat === 'all'
                    ? 'All Statuses'
                    : stat === 'active'
                      ? 'Active'
                      : 'On Leave'}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Results Info */}
        <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
          <span>
            Showing <span className="font-semibold text-black">{startIndex + 1}</span> to{' '}
            <span className="font-semibold text-black">
              {Math.min(startIndex + itemsPerPage, filteredEmployees.length)}
            </span>{' '}
            of <span className="font-semibold text-black">{filteredEmployees.length}</span> employees
          </span>
          <Button variant="outline" size="sm" className="gap-2 text-xs bg-transparent">
            <Download size={16} />
            Export
          </Button>
        </div>
      </Card>

      {/* Data Table */}
      <Card className="bg-white border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-slate-800 hover:bg-transparent">
                <TableHead className="bg-blue-50 text-gray-700 font-semibold">Name</TableHead>
                <TableHead className="bg-blue-50 text-gray-700 font-semibold">Employee ID</TableHead>
                <TableHead className="bg-blue-50 text-gray-700 font-semibold">Role</TableHead>
                <TableHead className="bg-blue-50 text-gray-700 font-semibold">Department</TableHead>
                <TableHead className="bg-blue-50 text-gray-700 font-semibold">Location</TableHead>
                <TableHead className="bg-blue-50 text-gray-700 font-semibold">Status</TableHead>
                <TableHead className="bg-blue-50 text-gray-700 font-semibold">Contact</TableHead>
                <TableHead className="bg-blue-50 text-gray-700 font-semibold text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedEmployees.length > 0 ? (
                paginatedEmployees.map((employee) => (
                  <TableRow
                    key={employee.id}
                    className="border-slate-800 hover:bg-blue-50/50 transition-colors"
                  >
                    <TableCell className="text-black font-medium">{employee.name}</TableCell>
                    <TableCell className="text-gray-600 text-sm">{employee.id}</TableCell>
                    <TableCell className="text-gray-700">{employee.role}</TableCell>
                    <TableCell className="text-gray-700">{employee.department}</TableCell>
                    <TableCell className="text-gray-700 flex items-center gap-1">
                      <MapPin size={14} className="text-gray-500" />
                      {employee.location}
                    </TableCell>
                    <TableCell>
                      <Badge className={statusColorMap[employee.status as keyof typeof statusColorMap]}>
                        {employee.status === 'active' ? 'Active' : 'On Leave'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-gray-700 text-sm">
                      <div className="flex gap-2">
                        <a
                          href={`tel:${employee.phone}`}
                          className="text-blue-400 hover:text-blue-300 transition-colors"
                          title="Call"
                        >
                          <Phone size={16} />
                        </a>
                        <a
                          href={`mailto:${employee.email}`}
                          className="text-blue-400 hover:text-blue-300 transition-colors"
                          title="Email"
                        >
                          <Mail size={16} />
                        </a>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-xs text-blue-400 hover:text-blue-300"
                      >
                        View Profile
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8 text-gray-600">
                    No employees found matching your criteria
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="bg-blue-50 border-t border-blue-200 px-6 py-4 flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Page <span className="font-semibold text-black">{currentPage}</span> of{' '}
            <span className="font-semibold text-black">{totalPages}</span>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="gap-1"
            >
              <ChevronLeft size={16} />
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="gap-1"
            >
              Next
              <ChevronRight size={16} />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
