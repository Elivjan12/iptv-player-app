import { useState } from 'react';
import { Plus, Edit, Trash2, FolderTree, Tv } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface Category {
  id: string;
  name: string;
  channelCount: number;
  color: string;
}

const defaultColors = [
  'bg-blue-500',
  'bg-green-500',
  'bg-purple-500',
  'bg-orange-500',
  'bg-pink-500',
  'bg-cyan-500',
  'bg-red-500',
  'bg-indigo-500',
];

const AdminCategories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [newCategory, setNewCategory] = useState({
    name: '',
    color: defaultColors[0]
  });

  const handleAddCategory = () => {
    if (!newCategory.name) return;

    const category: Category = {
      id: Date.now().toString(),
      name: newCategory.name,
      channelCount: 0,
      color: newCategory.color
    };

    setCategories([...categories, category]);
    setNewCategory({ name: '', color: defaultColors[0] });
    setAddDialogOpen(false);
  };

  const handleEditCategory = () => {
    if (!editingCategory) return;

    setCategories(categories.map(cat => 
      cat.id === editingCategory.id ? editingCategory : cat
    ));
    setEditDialogOpen(false);
    setEditingCategory(null);
  };

  const handleDeleteCategory = (id: string) => {
    setCategories(categories.filter(cat => cat.id !== id));
  };

  const openEditDialog = (category: Category) => {
    setEditingCategory(category);
    setEditDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Menaxhimi i Kategorive</h2>
          <p className="text-slate-400">Organizo kanalet në kategori</p>
        </div>
        <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-500 hover:bg-blue-600 text-white">
              <Plus className="h-4 w-4 mr-2" />
              Shto Kategori
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-800 border-slate-700 text-white">
            <DialogHeader>
              <DialogTitle>Shto Kategori të Re</DialogTitle>
              <DialogDescription className="text-slate-400">
                Krijo një kategori të re për të organizuar kanalet
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Emri i Kategorisë</Label>
                <Input
                  value={newCategory.name}
                  onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                  placeholder="p.sh., Sport, Filma..."
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
              <div>
                <Label>Ngjyra</Label>
                <div className="grid grid-cols-8 gap-2 mt-2">
                  {defaultColors.map(color => (
                    <button
                      key={color}
                      onClick={() => setNewCategory({ ...newCategory, color })}
                      className={`w-8 h-8 rounded-lg ${color} transition-transform hover:scale-110 ${
                        newCategory.color === color ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-800' : ''
                      }`}
                    />
                  ))}
                </div>
              </div>
              <Button onClick={handleAddCategory} className="w-full bg-blue-500 hover:bg-blue-600">
                Shto Kategorinë
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Categories Grid */}
      {categories.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((category) => (
            <Card
              key={category.id}
              className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 hover:border-slate-600 transition-all"
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 ${category.color} rounded-lg flex items-center justify-center`}>
                      <FolderTree className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-white">{category.name}</CardTitle>
                      <div className="flex items-center gap-1 text-sm text-slate-400">
                        <Tv className="h-3 w-3" />
                        <span>{category.channelCount} kanale</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => openEditDialog(category)}
                      className="text-slate-400 hover:text-blue-400"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-slate-400 hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent className="bg-slate-800 border-slate-700 text-white">
                        <AlertDialogHeader>
                          <AlertDialogTitle>Je i sigurt?</AlertDialogTitle>
                          <AlertDialogDescription className="text-slate-400">
                            Kjo veprim do të fshijë kategorinë "{category.name}". Kanalet do të transferohen në "Të Tjera".
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600">
                            Anulo
                          </AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDeleteCategory(category.id)}
                            className="bg-red-500 hover:bg-red-600"
                          >
                            Fshi
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Badge variant="outline" className={`border ${category.color.replace('bg-', 'border-')} text-white`}>
                  Aktive
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50">
          <CardContent className="text-center py-12">
            <div className="w-20 h-20 bg-slate-700/50 rounded-full flex items-center justify-center mx-auto mb-4">
              <FolderTree className="h-10 w-10 text-slate-500" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Asnjë Kategori</h3>
            <p className="text-slate-400 mb-4">Nuk ka kategori. Krijo kategorinë e parë!</p>
            <Button onClick={() => setAddDialogOpen(true)} className="bg-blue-500 hover:bg-blue-600">
              <Plus className="h-4 w-4 mr-2" />
              Shto Kategori
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Edit Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="bg-slate-800 border-slate-700 text-white">
          <DialogHeader>
            <DialogTitle>Ndrysho Kategorinë</DialogTitle>
            <DialogDescription className="text-slate-400">
              Ndrysho emrin dhe ngjyrën e kategorisë
            </DialogDescription>
          </DialogHeader>
          {editingCategory && (
            <div className="space-y-4">
              <div>
                <Label>Emri i Kategorisë</Label>
                <Input
                  value={editingCategory.name}
                  onChange={(e) => setEditingCategory({ ...editingCategory, name: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
              <div>
                <Label>Ngjyra</Label>
                <div className="grid grid-cols-8 gap-2 mt-2">
                  {defaultColors.map(color => (
                    <button
                      key={color}
                      onClick={() => setEditingCategory({ ...editingCategory, color })}
                      className={`w-8 h-8 rounded-lg ${color} transition-transform hover:scale-110 ${
                        editingCategory.color === color ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-800' : ''
                      }`}
                    />
                  ))}
                </div>
              </div>
              <Button onClick={handleEditCategory} className="w-full bg-blue-500 hover:bg-blue-600">
                Ruaj Ndryshimet
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminCategories;
