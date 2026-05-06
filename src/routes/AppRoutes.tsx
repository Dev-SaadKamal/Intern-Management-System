import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AdminDashboard, CreateTask, Home, InternDashboard, InternList, InternRequests, Login, MySubmissions, MyTasks, Register, SelectField, Submissions, SubmitTask, TaskList } from "../pages";
import ProtectedRoute from "../components/ProtectedRoute";

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />


                {/* Intern Routes */}
                <Route path="/intern-dashboard" element={
                    <ProtectedRoute allowedRoles={['intern']}>
                        <InternDashboard />
                    </ProtectedRoute>
                } />
                <Route path="/my-tasks" element={
                    <ProtectedRoute allowedRoles={['intern']}>
                        <MyTasks />
                    </ProtectedRoute>
                } />
                <Route path="/my-submissions" element={
                    <ProtectedRoute allowedRoles={['intern']}>
                        <MySubmissions />
                    </ProtectedRoute>
                } />
                <Route path="/select-field" element={
                    <ProtectedRoute allowedRoles={['intern']}>
                        <SelectField />
                    </ProtectedRoute>
                } />
                <Route path="/submit-task" element={
                    <ProtectedRoute allowedRoles={['intern']}>
                        <SubmitTask />
                    </ProtectedRoute>
                } />

                {/* Admin Routes */}
                <Route path="/admin-dashboard" element={
                    <ProtectedRoute allowedRoles={['admin']}>
                        <AdminDashboard />
                    </ProtectedRoute>
                } />
                <Route path="/create-task" element={
                    <ProtectedRoute allowedRoles={['admin']}>
                        <CreateTask />
                    </ProtectedRoute>
                } />
                <Route path="/task-list" element={
                    <ProtectedRoute allowedRoles={['admin']}>
                        <TaskList />
                    </ProtectedRoute>
                } />
                <Route path="/submissions" element={
                    <ProtectedRoute allowedRoles={['admin']}>
                        <Submissions />
                    </ProtectedRoute>
                } />
                <Route path="/intern-list" element={
                    <ProtectedRoute allowedRoles={['admin']}>
                        <InternList />
                    </ProtectedRoute>
                } />
                <Route path="/intern-requests" element={
                    <ProtectedRoute allowedRoles={['admin']}>
                        <InternRequests />
                    </ProtectedRoute>
                } />
            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;