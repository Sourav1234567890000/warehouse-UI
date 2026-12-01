import { useEffect, useState } from "react";
import {
  Box, Button, Paper, Table, TableBody, TableCell, TableHead, TableRow, TextField,
  MenuItem, Dialog, DialogTitle, DialogContent, DialogActions, Alert, Typography,
  CircularProgress,
} from "@mui/material";
import { getUsers, createUser, updateUser, resetUserPassword, deactivateUser } from "../services/userService";
import type { ManagedUser, CreateUserData } from "../services/userService";
import BackButton from "../components/BackButton";

type Role = "AUDITOR" | "TECHNICIAN";

const EMPTY_USER: CreateUserData = { username: "", email: "", role: "TECHNICIAN", password: "" };

// On phones: hide the table header and stack each row's cells
const TABLE_SX = {
  "@media (max-width: 599px)": {
    "& thead": { display: "none" },
    "& tbody, & tr, & td": { display: "block" },
    "& tr": { borderBottom: "2px solid #cbd5e1", py: 1 },
    "& td": { border: 0, py: 0.5, overflowWrap: "anywhere" },
  },
};

function UserManagement() {
  const [users, setUsers] = useState<ManagedUser[]>([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [openCreate, setOpenCreate] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openPassword, setOpenPassword] = useState(false);
  const [selectedUser, setSelectedUser] = useState<ManagedUser | null>(null);
  const [formData, setFormData] = useState<CreateUserData>(EMPTY_USER);
  const [editData, setEditData] = useState({ username: "", email: "", role: "TECHNICIAN" as Role });
  const [newPassword, setNewPassword] = useState("");


  const [creating, setCreating] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [deactivatingUserId, setDeactivatingUserId] = useState<number | null>(null);

  const fetchUsers = async () => {
    try {
      setUsers(await getUsers());
    } catch {
      setError("Unable to fetch users.");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Shared success/error handling for every user action
  const runAction = async (action: () => Promise<unknown>, success: string, failure: string) => {
    setError("");
    setMessage("");
    try {
      await action();
      setMessage(success);
      await fetchUsers();
      return true;
    } catch {
      setError(failure);
      return false;
    }
  };

  const handleCreate = async () => {
    if (creating) return;
    setCreating(true);

    try {
      const ok = await runAction(
        () => createUser(formData),
        "User created successfully.",
        "Unable to create user. Check the entered details."
      );

      if (ok) {
        setOpenCreate(false);
        setFormData(EMPTY_USER);
      }
    } finally {
      setCreating(false);
    }
  };

  const handleEdit = async () => {
    if (!selectedUser || updating) return;
    setUpdating(true);

    try {
      const ok = await runAction(
        () => updateUser(selectedUser.id, editData),
        "User updated successfully.",
        "Unable to update user."
      );

      if (ok) setOpenEdit(false);
    } finally {
      setUpdating(false);
    }
  };

  const handlePasswordReset = async () => {
    if (!selectedUser || resetting) return;
    setResetting(true);

    try {
      const ok = await runAction(
        () => resetUserPassword(selectedUser.id, newPassword),
        "Password reset successfully.",
        "Unable to reset password."
      );

      if (ok) {
        setOpenPassword(false);
        setNewPassword("");
      }
    } finally {
      setResetting(false);
    }
  };

  const handleDeactivate = async (userId: number) => {
    if (deactivatingUserId !== null) return;
    if (!window.confirm("Are you sure you want to deactivate this user?")) return;

    setDeactivatingUserId(userId);

    try {
      await runAction(
        () => deactivateUser(userId),
        "User deactivated successfully.",
        "Unable to deactivate user."
      );
    } finally {
      setDeactivatingUserId(null);
    }
  };

  // Errors must also show inside an open dialog, or they stay hidden behind it
  const errorAlert = error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>;

  return (
    <Box sx={{ p: { xs: 1, md: 3 } }}>
      <BackButton />

      <Typography component="h1" sx={{ fontSize: { xs: 24, md: 32 }, fontWeight: 700, my: 2 }}>
        User Management
      </Typography>

      {errorAlert}
      {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}

      <Button variant="contained" onClick={() => { setError(""); setOpenCreate(true); }} sx={{ mb: 3, width: { xs: "100%", sm: "auto" } }}>
        Create User
      </Button>

      <Paper sx={{ overflowX: "auto" }}>
        <Table sx={TABLE_SX}>
          <TableHead>
            <TableRow>
              <TableCell>Username</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Role</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell>{user.username}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.role}</TableCell>
                <TableCell>{user.is_active ? "Active" : "Inactive"}</TableCell>
                <TableCell>
                  {user.is_active && user.role !== "ADMIN" && (
                    <>
                      <Button onClick={() => {
                        setError("");
                        setSelectedUser(user);
                        setEditData({ username: user.username, email: user.email, role: user.role as Role });
                        setOpenEdit(true);
                      }}>
                        Edit
                      </Button>
                      <Button onClick={() => { setError(""); setSelectedUser(user); setNewPassword(""); setOpenPassword(true); }}>
                        Reset Password
                      </Button>
                      <Button
                        color="error"
                        onClick={() => handleDeactivate(user.id)}
                        disabled={deactivatingUserId !== null}
                      >
                        {deactivatingUserId === user.id
                          ? <><CircularProgress size={16} sx={{ mr: 1 }} /> Deactivating...</>
                          : "Deactivate"}
                      </Button>
                    </>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      {/* Create user */}
      <Dialog open={openCreate} onClose={() => setOpenCreate(false)} fullWidth maxWidth="xs">
        <DialogTitle>Create User</DialogTitle>
        <DialogContent>
          {errorAlert}
          <TextField label="Username" fullWidth margin="normal" value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })} />
          <TextField label="Email" type="email" fullWidth margin="normal" value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
          <TextField select label="Role" fullWidth margin="normal" value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value as Role })}>
            <MenuItem value="AUDITOR">Auditor</MenuItem>
            <MenuItem value="TECHNICIAN">Technician</MenuItem>
          </TextField>
          <TextField label="Password" type="password" fullWidth margin="normal" value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenCreate(false)}>Cancel</Button>
          <Button onClick={handleCreate} variant="contained" disabled={creating}>
            {creating ? <><CircularProgress size={18} sx={{ mr: 1 }} /> Creating...</> : "Create"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit user */}
      <Dialog open={openEdit} onClose={() => setOpenEdit(false)} fullWidth maxWidth="xs">
        <DialogTitle>Update User</DialogTitle>
        <DialogContent>
          {errorAlert}
          <TextField label="Username" fullWidth margin="normal" value={editData.username}
            onChange={(e) => setEditData({ ...editData, username: e.target.value })} />
          <TextField label="Email" type="email" fullWidth margin="normal" value={editData.email}
            onChange={(e) => setEditData({ ...editData, email: e.target.value })} />
          <TextField select label="Role" fullWidth margin="normal" value={editData.role}
            onChange={(e) => setEditData({ ...editData, role: e.target.value as Role })}>
            <MenuItem value="AUDITOR">Auditor</MenuItem>
            <MenuItem value="TECHNICIAN">Technician</MenuItem>
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenEdit(false)}>Cancel</Button>
          <Button onClick={handleEdit} variant="contained" disabled={updating}>
            {updating ? <><CircularProgress size={18} sx={{ mr: 1 }} /> Updating...</> : "Save"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Reset password */}
      <Dialog open={openPassword} onClose={() => setOpenPassword(false)} fullWidth maxWidth="xs">
        <DialogTitle>Reset Password</DialogTitle>
        <DialogContent>
          {errorAlert}
          <TextField label="New Password" type="password" fullWidth margin="normal" value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenPassword(false)}>Cancel</Button>
          <Button onClick={handlePasswordReset} variant="contained" disabled={resetting}>
            {resetting ? <><CircularProgress size={18} sx={{ mr: 1 }} /> Resetting...</> : "Reset Password"}
          </Button>        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default UserManagement;