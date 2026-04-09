<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;

class UserController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->get('search');

        $users = User::when($search, function ($query, $search) {
            return $query->where(function($q) use ($search) {
                $q->where('name', 'LIKE', "%{$search}%")
                  ->orWhere('email', 'LIKE', "%{$search}%");
            });
        })->paginate(10);

        return view("admin.users.index", compact("users", "search"));
    }

    public function create()
    {
        return view("admin.users.create");
    }

    public function store(Request $request)
    {
        $validate = $request->validate([
            'name' => 'required|unique:Users',
            'email' => 'required|email|unique:Users',
            'password' => 'required|string',
            'role' => 'required|in:admin,customer',
            // 'image' => 'required|image|mimes:jpg,png,jpeg|max:51200 '
        ]);
        $validate['password'] = Hash::make($validate['password']);
        // if ($request->hasFile('image')) {
        //     $validate['image'] = $request->file('image')->store('users', 'public');
        // }
        User::create($validate);
        return redirect()->route('user')->with('success', 'User Created');
    }

    public function edit($id)
    {
        $user = User::find($id);
        return view('admin.users.edit', compact('user'));
    }

    public function update(Request $request, $id)
    {
        $user = User::find($id);
        $validated = $request->validate([
            'name' => 'required|unique:Users,name,' . $user->id,
            'email' => 'required|email|unique:Users,email,' . $user->id,
            'password' => 'required|string',
            'role' => 'required|in:admin,customer',
            // 'image' => 'nullable|image|mimes:jpg,png,jpeg|max:51200'
        ]);
        // if ($request->hasFile('image')) {
        //     if ($user->image && Storage::disk('public')->exists($user->image)) {
        //         Storage::disk('public')->delete($user->image);
        //     }
        // r   $validated['image'] = $request->file('image')->store('users', 'public');
        // }
        $user->update($validated);
        return redirect()->route('user')->with('success', 'User Updated');
    }

    public function delete($id)
    {
        $user = User::find($id);
        $user->delete();
        return redirect()->route('user')->with('success', 'User Deleted');
    }
}
