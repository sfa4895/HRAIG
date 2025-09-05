import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Switch } from '../ui/switch';
import { createChatRoom } from '../../api/chat';
import { useToast } from '../../hooks/useToast';

interface CreateRoomModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onRoomCreated: () => void;
}

interface FormData {
  name: string;
  type: 'guruh' | 'fan' | 'e\'lon';
  description: string;
  isPublic: boolean;
}

export function CreateRoomModal({ open, onOpenChange, onRoomCreated }: CreateRoomModalProps) {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const { register, handleSubmit, watch, setValue, reset, formState: { errors } } = useForm<FormData>({
    defaultValues: {
      name: '',
      type: 'guruh',
      description: '',
      isPublic: true
    }
  });

  const roomType = watch('type');

  const onSubmit = async (data: FormData) => {
    try {
      setLoading(true);
      await createChatRoom(data);
      toast({
        title: 'Muvaffaqiyat',
        description: 'Yangi xona muvaffaqiyatli yaratildi',
      });
      reset();
      onRoomCreated();
      onOpenChange(false);
      console.log('Room created successfully:', data);
    } catch (error) {
      console.error('Error creating room:', error);
      toast({
        title: 'Xatolik',
        description: 'Xona yaratishda xatolik yuz berdi',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const getRoomTypeDescription = (type: string) => {
    switch (type) {
      case 'guruh':
        return 'Talabalar guruhi uchun chat xonasi';
      case 'fan':
        return 'Ma\'lum fan bo\'yicha muhokamalar';
      case 'e\'lon':
        return 'Faqat o\'qituvchilar e\'lon qila oladigan kanal';
      default:
        return '';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-background/95 backdrop-blur-sm border border-border/50">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Yangi chat xonasi yaratish
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Room Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Xona nomi *</Label>
            <Input
              id="name"
              {...register('name', { required: 'Xona nomi kiritilishi shart' })}
              placeholder="Masalan: Informatika 1-kurs"
              className="bg-background/50"
            />
            {errors.name && (
              <p className="text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>

          {/* Room Type */}
          <div className="space-y-2">
            <Label htmlFor="type">Xona turi *</Label>
            <Select
              value={roomType}
              onValueChange={(value: 'guruh' | 'fan' | 'e\'lon') => setValue('type', value)}
            >
              <SelectTrigger className="bg-background/50">
                <SelectValue placeholder="Xona turini tanlang" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="guruh">
                  <div className="flex flex-col items-start">
                    <span>Guruh xonasi</span>
                    <span className="text-xs text-muted-foreground">Talabalar guruhi uchun</span>
                  </div>
                </SelectItem>
                <SelectItem value="fan">
                  <div className="flex flex-col items-start">
                    <span>Fan xonasi</span>
                    <span className="text-xs text-muted-foreground">Fan bo'yicha muhokamalar</span>
                  </div>
                </SelectItem>
                <SelectItem value="e'lon">
                  <div className="flex flex-col items-start">
                    <span>E'lonlar kanali</span>
                    <span className="text-xs text-muted-foreground">Faqat o'qituvchilar yoza oladi</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              {getRoomTypeDescription(roomType)}
            </p>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Tavsif</Label>
            <Textarea
              id="description"
              {...register('description')}
              placeholder="Xona haqida qisqacha ma'lumot..."
              className="bg-background/50 min-h-[80px]"
              rows={3}
            />
          </div>

          {/* Public/Private Toggle */}
          <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
            <div className="space-y-1">
              <Label htmlFor="isPublic" className="text-sm font-medium">
                Ommaviy xona
              </Label>
              <p className="text-xs text-muted-foreground">
                Barcha foydalanuvchilar ko'ra oladi va qo'shila oladi
              </p>
            </div>
            <Switch
              id="isPublic"
              checked={watch('isPublic')}
              onCheckedChange={(checked) => setValue('isPublic', checked)}
            />
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={loading}
            >
              Bekor qilish
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Yaratilmoqda...
                </div>
              ) : (
                'Xona yaratish'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}